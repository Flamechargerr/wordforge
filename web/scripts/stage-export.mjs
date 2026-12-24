// Keep Cloudflare Pages' configured output path at the repository root.
import { accessSync, renameSync, rmSync } from "node:fs";

const source = new URL("../out/", import.meta.url);
const target = new URL("../../out/", import.meta.url);

accessSync(new URL("index.html", source));
rmSync(target, { recursive: true, force: true });
renameSync(source, target);
