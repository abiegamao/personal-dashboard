import { Business, BUSINESS_LABELS, BUSINESS_COLORS } from "@/lib/types";
import { cn } from "@/lib/utils";

interface BusinessBadgeProps {
  business: Business;
  size?: "sm" | "md";
}

export function BusinessBadge({ business, size = "sm" }: BusinessBadgeProps) {
  return (
    <span
      className={cn(
        "inline-block border-2 border-black font-black uppercase tracking-widest",
        BUSINESS_COLORS[business],
        size === "sm" ? "text-[10px] px-2 py-0.5" : "text-xs px-3 py-1"
      )}
    >
      {BUSINESS_LABELS[business]}
    </span>
  );
}
