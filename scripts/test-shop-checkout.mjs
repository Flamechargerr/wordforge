import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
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
  assert.match(link.searchParams.get("body"), /Confirmation date or order reference:/);
  assert.match(link.searchParams.get("body"), /UPI transaction reference:/);
  assert.match(link.searchParams.get("body"), /email address I used to place the order/);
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
