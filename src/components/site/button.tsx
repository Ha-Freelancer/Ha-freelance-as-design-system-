import { cn } from "@/lib/cn";

export function buttonClass(variant: "paper" | "solid" | "quiet" = "paper", className?: string) {
  return cn(
    "btn",
    variant === "paper" && "btn-paper",
    variant === "solid" && "btn-solid",
    variant === "quiet" && "btn-quiet",
    className,
  );
}
