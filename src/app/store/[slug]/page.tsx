import { notFound } from "next/navigation";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { SiteHeader } from "@/components/word-tools/site-header";
import { Sample } from "@/components/printables/shop";
import { catalog, orderAddress, orderLink, orderSubject } from "@/lib/wordforge/catalog";

type Props = { params: Promise<{slug:string}> };
export function generateStaticParams() {
  return catalog.map(({slug})=>({slug}));
}
async function product({params}:Props) {
  const {slug} = await params;
  return catalog.find(p=>p.slug===slug) ?? notFound();
}
export async function generateMetadata(props:Props) {
  const p=await product(props);
  return {title:`${p.title} · ${p.count} to print`,description:p.description,alternates:{canonical:`/store/${p.slug}/`}};
}

export default async function Pack(props:Props) {
  const p=await product(props);
  const samples=p.slug==="collection" ? catalog.filter(item=>item!==p) : [p];
  const collection = p.slug === "collection";
  return <>
    <SiteHeader/>
    <main id="main-content" className="mx-auto w-full max-w-6xl px-5 py-9 sm:px-10">
      <a className="font-semibold text-primary hover:underline" href="/store/">← All printables</a>
      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="space-y-4">
          <p className="text-sm font-semibold text-primary">{collection ? "Availability enquiry" : `${p.count} · ${p.format} · A4`}</p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{p.title}</h1>
          <p className="leading-relaxed">{p.contents}</p>
          <p className="text-sm text-muted-foreground">For personal or classroom use. Digital delivery by email. You may print copies for your own class.</p>
          <section aria-labelledby="email-checkout" className="rounded-2xl border bg-card p-5">
            <h2 id="email-checkout" className="text-xl font-bold">How to order</h2>
            <p className="mt-2 text-3xl font-bold">₹{p.amount} <span className="text-sm font-medium text-muted-foreground">{collection ? "listed price · confirm availability" : "one-time payment"}</span></p>
            <ol className="my-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed">
              <li><strong>Request by email.</strong> The button opens a draft. Send it from the address where you want the file.</li>
              <li><strong>Wait for confirmation.</strong> We’ll confirm the pack, total, delivery estimate and UPI details by reply. Don’t pay before you receive that reply.</li>
              <li><strong>Pay, then reply with the transaction reference.</strong> We check the settled payment and email the file. Delivery is not automatic.</li>
            </ol>
            <a href={orderLink(p)} className="block rounded-xl bg-primary p-3 text-center font-bold text-primary-foreground">{collection ? "Ask about the collection by email" : `Request ${p.title} · ₹${p.amount}`}</a>
            <details className="mt-4 text-sm leading-relaxed">
              <summary className="cursor-pointer rounded py-2 font-semibold">No email app? Write to us directly</summary>
              <p className="mt-2 break-words">To: <strong>{orderAddress}</strong></p>
              <p className="mt-1 break-words">Subject: <strong>{orderSubject(p)}</strong></p>
            </details>
            <details className="mt-2 border-t pt-2 text-sm leading-relaxed">
              <summary className="cursor-pointer rounded py-2 font-semibold">Already paid after confirmation?</summary>
              <p className="my-2">Reply in your confirmation thread with the UPI transaction reference. If you can’t find it, use the same email address to send the reference and your original confirmation date or order reference.</p>
              <a href={orderLink(p,"reference")} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Open a payment-reference draft</a>
              <p className="text-muted-foreground">Never send a PIN, OTP or bank statement.</p>
            </details>
          </section>
          <p className="text-sm"><a className="underline" href="/terms/">Order terms</a> · <a className="underline" href="/privacy/">Privacy</a> · <a className="underline" href="/contact/">Support</a></p>
        </div>
        <aside className={`rounded-3xl p-5 text-[#103e34] sm:p-8 ${p.color}`}>
          <h2 className="text-xl font-bold">Try a free sample</h2>
          <div className="my-3 flex flex-col items-start text-sm [&_a]:text-[#103e34]">{samples.map(item=><Sample key={item.slug} slug={item.slug}/>)}</div>
          <div className={samples.length>1?"grid grid-cols-2 gap-3":""}>{samples.map(item=>
            <a key={item.slug} href={`/samples/${item.slug}.pdf`}><img width="834" height="1179" src={`/samples/${item.slug}.png`} alt={`First page of ${item.title}. Open sample PDF.`} className="w-full rounded-md shadow-lg"/></a>
          )}</div>
        </aside>
      </div>
    </main>
    {getContentFooter()}
  </>;
}
