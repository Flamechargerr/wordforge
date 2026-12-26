import { test as nodeTest } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, dirname, join } from "node:path";

// This release path uses Bash and Unix find/tr in Cloudflare Pages.
const test = (name, run) => nodeTest(name, { skip: process.platform === "win32" }, run);
const base = new URL("../../", import.meta.url);
const packageJson = JSON.parse(readFileSync(new URL("package.json", base), "utf8"));
// Run the real release entry points, stubbing the three app subprocesses only.
const fixture = `
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
const phase = process.argv[2];
if (phase === process.env.FAIL_PHASE) process.exit(1);
if (phase !== "build") process.exit(0);
const files = [
  "index.html", "unscramble/index.html", "word-finder/index.html", "anagram-solver/index.html",
  "wordle-helper/index.html", "scrabble-score/index.html", "word-counter/index.html",
  "jumble-solver/index.html", "blog/index.html", "about/index.html", "contact/index.html",
  "privacy/index.html", "terms/index.html", "dmca/index.html", "practice/index.html",
  "store/index.html", "word-ladder/index.html", "robots.txt", "ads.txt", "_headers",
  "favicon.svg", "data/word-index.json", "sitemap.xml",
];
const write = (file, data) => {
  const path = "out/" + file;
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, data);
};
for (const file of files) {
  if (file !== process.env.ABSENT_FILE) write(file, file === process.env.EMPTY_FILE ? "" : "fixture");
}
for (let i = files.length; i < Number(process.env.FILE_COUNT ?? 0); i++) {
  write(i === files.length ? "filler/with\\na-newline.txt" : "filler/" + i + ".txt", "x");
}
`;

function exercise(options = {}, { legacy = false, oldNode = false } = {}) {
  const cwd = mkdtempSync(join(tmpdir(), "wordforge-release-test-"));
  try {
    mkdirSync(join(cwd, "web/scripts"), { recursive: true });
    copyFileSync(new URL("web/scripts/check.sh", base), join(cwd, "web/scripts/check.sh"));
    writeFileSync(join(cwd, "package.json"), JSON.stringify({ scripts: {
      build: packageJson.scripts.build,
      "build:cf": packageJson.scripts["build:cf"],
      "build:export": "node fixture.mjs build",
      "check:export": "node fixture.mjs audit",
      lint: "node fixture.mjs lint",
    } }));
    writeFileSync(join(cwd, "fixture.mjs"), fixture);
    let env = { ...process.env, ...options };
    if (oldNode) {
      mkdirSync(join(cwd, "bin"));
      const fakeNode = join(cwd, "bin/node");
      writeFileSync(fakeNode, "#!/usr/bin/env bash\necho v20.17.0\n");
      chmodSync(fakeNode, 0o755);
      env = { ...env, PATH: join(cwd, "bin") + delimiter + env.PATH };
    }
    const [exe, ...args] = legacy
      ? ["bash", "web/scripts/check.sh"]
      : ["npm", "run", options.RUN_CF ? "build:cf" : "build"];
    return spawnSync(exe, args, { cwd, env, encoding: "utf8" });
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

function expectBlocked(result, error) {
  const output = result.stdout + result.stderr;
  assert.equal(result.status, 1, output);
  assert.doesNotMatch(output, /^(?:WordForge release checks passed|Static export ready)/m);
  if (error) assert.match(output, error);
}

test("build gate accepts a healthy export", () => {
  const r = exercise();
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /release checks passed \(23 export files\)/);
});

test("Cloudflare build alias rejects a lint failure", () => {
  const r = exercise({ RUN_CF: "1", FAIL_PHASE: "lint" });
  expectBlocked(r);
  assert.doesNotMatch(r.stdout, /fixture\.mjs build/);
});

test("canonical build rejects a failed static build", () => {
  expectBlocked(exercise({ FAIL_PHASE: "build" }));
});

test("canonical build rejects a failed export audit", () => {
  expectBlocked(exercise({ FAIL_PHASE: "audit" }));
});

test("canonical build rejects a missing required asset", () => {
  expectBlocked(exercise({ ABSENT_FILE: "robots.txt" }), /missing or empty: out\/robots\.txt/);
});

test("canonical build rejects an empty critical route", () => {
  expectBlocked(exercise({ EMPTY_FILE: "store/index.html" }), /missing or empty: out\/store\/index\.html/);
});

test("accepts exactly 20,000 files, even with a newline in a filename", () => {
  const r = exercise({ FILE_COUNT: "20000" });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /20000 export files/);
});

test("rejects 20,001 files", () => {
  expectBlocked(exercise({ FILE_COUNT: "20001" }), /20001 export files exceed/);
});

test("existing check.sh refuses the unsupported older Node major before npm", () => {
  const r = exercise({}, { legacy: true, oldNode: true });
  expectBlocked(r, /require Node\.js 24/);
  assert.doesNotMatch(r.stdout, /fixture\.mjs lint/);
});
