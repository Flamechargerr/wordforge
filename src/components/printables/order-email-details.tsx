"use client";

import { useState } from "react";

export function OrderEmailDetails({ address, subject }: { address: string; subject: string }) {
  const [status, setStatus] = useState("");

  async function copy(label: string, value: string) {
    setStatus("");
    try {
      await navigator.clipboard.writeText(value);
      setStatus(`Copied ${label}.`);
    } catch {
      setStatus(`Could not copy ${label}. Select and copy the text above.`);
    }
  }

  return (
    <>
      <p className="mt-2">Open your usual email service, start a new message, and use these details:</p>
      <dl className="mt-2 space-y-2">
        {[
          { label: "email address", title: "To", value: address },
          { label: "subject", title: "Subject", value: subject },
        ].map(({ label, title, value }) => (
          <div key={title} className="rounded-xl bg-muted px-3 pt-2">
            <dt className="font-medium">{title}</dt>
            <dd>
              <p className="select-text break-words font-semibold">{value}</p>
              <button
                type="button"
                className="min-h-11 cursor-pointer rounded font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                onClick={() => void copy(label, value)}
              >
                Copy {label}
              </button>
            </dd>
          </div>
        ))}
      </dl>
      <p role="status" className="mt-2 empty:mt-0">{status}</p>
    </>
  );
}
