"use client";

import { useState } from "react";
import { Share2, MessageCircle, Download } from "lucide-react";

type Card = { title: string; result: string; label: string };

function downloadCard({ title, result, label }: Card, url: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1080;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  ctx.fillStyle = "#09382f";
  ctx.fillRect(0, 0, 1080, 1080);
  ctx.textAlign = "center";
  ctx.fillStyle = "#c8f28f";
  ctx.font = "bold 54px sans-serif";
  ctx.fillText("WordForge", 540, 158);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 76px sans-serif";
  ctx.fillText(title, 540, 355, 940);
  ctx.fillStyle = "#c8f28f";
  ctx.fillRect(85, 425, 910, 260);
  ctx.fillStyle = "#09382f";
  ctx.font = "bold 116px sans-serif";
  ctx.fillText(result, 540, 597, 795);
  ctx.fillStyle = "white";
  ctx.font = "46px sans-serif";
  ctx.fillText(label, 540, 790, 920);
  ctx.font = "bold 36px sans-serif";
  ctx.fillText(url.replace("https://", ""), 540, 960, 940);
  const link = document.createElement("a");
  link.download = "wordforge-score.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export function Share({
  url,
  message,
  copyLabel = "Copy challenge link",
  card,
  whatsApp,
}: {
  url: string;
  message: string;
  copyLabel?: string;
  card?: Card;
  whatsApp?: { label: string; message: string };
}) {
  const [notice, setNotice] = useState("");
  const text = message + " " + url;
  const whatsAppText = whatsApp ? whatsApp.message + " " + url : text;
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setNotice("Copied!");
    } catch {
      setNotice("Copy manually · " + text);
    }
  }
  async function share() {
    if (!navigator.share) return copy();
    try {
      await navigator.share({ text: message, url });
      setNotice("");
    } catch (e) {
      if ((e as Error).name !== "AbortError") await copy();
    }
  }
  const style =
    "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border bg-background px-3 font-medium";
  return (
    <div className="my-2 text-sm">
      <div className="flex flex-wrap items-center gap-2">
        <button className="min-h-11 font-semibold text-primary underline" onClick={copy}>
          {copyLabel}
        </button>
        <button className={style} onClick={share}>
          <Share2 aria-hidden size={16} />
          Share
        </button>
        <a
          className={style}
          target="_blank"
          rel="noopener noreferrer"
          href={"https://wa.me/?text=" + encodeURIComponent(whatsAppText)}
        >
          <MessageCircle size={16} aria-hidden />
          {whatsApp?.label ?? "WhatsApp"}
        </a>
        {card && (
          <button
            className={style}
            onClick={() => {
              try {
                downloadCard(card, url);
              } catch {
                setNotice("Couldn’t save the image. Copy the score instead.");
              }
            }}
          >
            <Download size={16} aria-hidden />
            Save scorecard
          </button>
        )}
      </div>
      <p className="break-words select-text" role="status">
        {notice}
      </p>
    </div>
  );
}
