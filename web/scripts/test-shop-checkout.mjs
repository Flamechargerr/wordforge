import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { catalog, orderAddress, orderLink, orderSubject } from "../src/lib/wordforge/catalog.ts";

test("every pack request carries the exact SKU and asks the buyer to wait", () => {
  for (const pack of catalog) {
    const request = new URL(orderLink(pack));
    assert.equal(request.protocol, "mailto:");
    assert.equal(request.pathname, orderAddress);
    assert.equal(request.searchParams.get("subject"), orderSubject(pack));
    assert.ok(request.searchParams.get("subject").includes("[" + pack.slug + "] · ₹" + pack.amount));
    assert.match(request.searchParams.get("body"), /availability.*delivery time before I pay/);
  }
});

test("standalone payment reference includes the order confirmation and transaction reference", () => {
  const pack = catalog.find(p => p.slug === "vocabulary");
  const link = new URL(orderLink(pack, "reference"));
  assert.notEqual(link.searchParams.get("subject"), new URL(orderLink(pack)).searchParams.get("subject"));
  assert.match(link.searchParams.get("subject"), /\[vocabulary\] · ₹99/);
  assert.equal(link.searchParams.get("body"), [
    "I have a confirmed order for Vocabulary lab [vocabulary], ₹99.",
    "Confirmation date or order reference: ",
    "UPI transaction reference: ",
    "Please deliver to the email address I used to place the order.",
  ].join("\r\n"));
  assert.equal((link.search.match(/%0D%0A/g) ?? []).length, 3);
});

test("store does not accept unconfirmed payments or promise unverified shared contents", () => {
  const storefront = readFileSync("src/app/store/page.tsx", "utf8");
  const checkout = readFileSync("src/app/store/[slug]/page.tsx", "utf8");
  assert.doesNotMatch(storefront, /share a 160-word collection/i);
  assert.doesNotMatch(catalog.find(p => p.slug === "collection").contents, /same 160 words/i);
  assert.doesNotMatch(checkout, /upiLink|upiId|upi:\/\/|Pay .* in a UPI app/);
  assert.match(checkout, /Wait for confirmation/);
  assert.match(checkout, /Reply in your confirmation thread/);
  assert.match(checkout, /Delivery is not automatic/);
});

test("the featured mobile sample paths point to A4 and US Letter PDFs", () => {
  for (const slug of ["anagrams", "vocabulary"]) {
    for (const format of ["", "-letter"]) {
      const sample = readFileSync(`public/samples/${slug}${format}.pdf`);
      assert.equal(sample.subarray(0, 5).toString(), "%PDF-");
    }
  }
});

test("Practice has one paid entry, through the shop's email-first anagram product", () => {
  const practice = readFileSync("src/app/practice/page.tsx", "utf8");
  assert.ok(catalog.some(p => p.slug === "anagrams"));
  assert.match(practice, /href=\{`\/store\/\$\{pack\.slug\}\/\`\}/);
  assert.match(practice, /<Daily \/>/);
  assert.match(practice, /Five free printable anagrams/);
  assert.match(practice, /<Sample slug=\{pack.slug\} \/>/);
  assert.doesNotMatch(practice, /wordforge-upi|upiLink|upiId|mailto:|WORDFORGE_PACK_CHECKOUT_URL/);
});


test("shop price is presented as conditional and the operator guide no longer references a Practice QR", () => {
  const productPage = readFileSync("src/app/store/[slug]/page.tsx", "utf8");
  const guide = readFileSync(new URL("../../docs/MONETIZATION.md", import.meta.url), "utf8");
  assert.match(productPage, /listed price · confirm availability/);
  assert.doesNotMatch(productPage, /one-time payment/);
  assert.doesNotMatch(guide, /QR on the practice page/i);
  assert.match(guide, /No public page provides a payment QR/);
});

test("the four-pack collection has a verified description and stays email-first", () => {
  const collection = catalog.find(pack => pack.slug === "collection");
  assert.equal(collection.amount, 599);
  assert.equal(collection.count, "444 pages");
  assert.equal(collection.format, "4 PDFs in one ZIP");
  assert.match(collection.contents, /100 word searches, 100 mini crosswords, 20 vocabulary worksheets and 30 game night anagrams/);
  assert.match(collection.contents, /wait for order confirmation before paying/);
  assert.doesNotMatch(collection.contents, /enquiry only/i);
  const checkout = readFileSync("src/app/store/[slug]/page.tsx", "utf8");
  assert.match(checkout, /Request the full collection by email/);
  for (const file of ["search.pdf", "cross.pdf", "vocabulary.pdf", "anagrams.pdf", "collection.zip", "WordForge-Full-Collection-A4.zip"]) {
    assert.ok(!existsSync("public/" + file), "Paid master must not be exposed: " + file);
  }
});
