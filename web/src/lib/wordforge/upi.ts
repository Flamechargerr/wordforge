// Keep the two printed QR payloads in sync with these links.
export const upiId = "anamay2005@okicici";

export function upiLink(note: string, amount?: number) {
  const price = amount === undefined ? "" : "&am=" + amount.toFixed(2);
  return `upi://pay?pa=${encodeURIComponent(upiId)}&pn=Anamay%20Tripathy${price}&cu=INR&tn=${encodeURIComponent(note)}`;
}
