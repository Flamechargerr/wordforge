interface AdSlotProps {
  slot: string;
  format?: "auto" | "horizontal" | "vertical" | "rectangle";
  className?: string;
  label?: string;
}

// Placement names are not AdSense unit IDs. Keep slots off until IDs are assigned.
export function AdSlot(_props: AdSlotProps) {
  return null;
}
