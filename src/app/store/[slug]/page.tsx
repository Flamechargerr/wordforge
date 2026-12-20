import { notFound } from "next/navigation";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { SiteHeader } from "@/components/word-tools/site-header";
import { Sample } from "@/components/printables/shop";
import { catalog, orderAddress, orderLink } from "@/lib/wordforge/catalog";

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
  const pay = "upi://pay?pa=anamay2005%40okicici&pn=Anamay%20Tripathy&am="+p.amount+".00&cu=INR&tn="+encodeURIComponent("WordForge "+p.slug);
  return <>
    <SiteHeader/>
    <main id="main-content" className="mx-auto w-full max-w-6xl px-5 py-9 sm:px-10">
      <a className="font-semibold text-primary hover:underline" href="/store/">← All printables</a>
      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="space-y-4">
          <p className="text-sm font-semibold text-primary">{p.count} · {p.format} · A4</p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{p.title}</h1>
          <p className="leading-relaxed">{p.contents}</p>
          <p className="text-sm text-muted-foreground">For personal or classroom use. Digital delivery by email. You may print copies for your own class.</p>
          <div className="rounded-2xl border bg-card p-5">
            <p className="text-3xl font-bold">₹{p.amount} <span className="text-sm font-medium text-muted-foreground">one-time payment</span></p>
            <p className="my-3 text-sm leading-relaxed">Email us first. Wait for a reply confirming availability and delivery time before paying by UPI. We verify each payment manually.</p>
            <a href={orderLink(p)} className="block rounded-xl bg-primary p-3 text-center font-bold text-primary-foreground">Request this pack by email</a>
            <p className="mt-3 break-all text-center text-sm">{orderAddress}</p>
            <details className="mt-5 border-t pt-4 text-sm leading-relaxed">
              <summary className="cursor-pointer font-semibold">I have confirmation. Show UPI instructions</summary>
              <p className="my-3">Pay ₹{p.amount} once to <strong>anamay2005@okicici</strong>. Verify the recipient and amount in your app. Never share a PIN, OTP or statement.</p>
              <a href={pay} className="inline-block rounded-lg border px-4 py-3 font-semibold">Pay ₹{p.amount} in a UPI app</a>
              <p className="my-3">Then reply to our email with your transaction reference. Use the same thread for delivery help or duplicate payments.</p>
              <a href={orderLink(p,true)} className="underline">Email a transaction reference</a>
            </details>
          </div>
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
