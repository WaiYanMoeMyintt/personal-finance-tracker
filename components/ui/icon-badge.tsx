import * as React from "react";
import { cn } from "cn";
import type { IconTone } from "@/lib/mock-data";

const toneStyles: Record<IconTone, string> = {
  mint: "bg-[#E4F8EF] text-[#1EA975]",
  blue: "bg-[#E6F0FF] text-[#3B82F6]",
  purple: "bg-[#EFEAFE] text-[#7B4EFF]",
  orange: "bg-[#FFF0E5] text-[#F57C2D]",
  amber: "bg-[#FEF6DC] text-[#E5A910]",
  teal: "bg-[#E3F7F8] text-[#14A8B0]",
  green: "bg-[#E7F8EB] text-[#28B45E]",
};

interface IconBadgeProps extends React.ComponentProps<"div"> {
  tone?: IconTone;
  shape?: "circle" | "squircle";
  size?: "sm" | "md" | "lg";
}

function IconBadge({
  tone = "purple",
  shape = "circle",
  size = "md",
  className,
  children,
  ...props
}: IconBadgeProps) {
  return (
    <div
      data-slot="icon-badge"
      className={cn(
        "flex shrink-0 items-center justify-center transition-transform duration-200",
        toneStyles[tone],
        shape === "circle" ? "rounded-full" : "rounded-2xl",
        size === "sm" && "size-9 [&_svg]:size-4",
        size === "md" && "size-10 [&_svg]:size-[18px]",
        size === "lg" && "size-11 [&_svg]:size-5",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export { IconBadge };
