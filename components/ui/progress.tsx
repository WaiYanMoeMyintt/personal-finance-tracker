import * as React from "react";
import { cn } from "cn";

interface ProgressProps extends React.ComponentProps<"div"> {
  value: number;
  tone?: "purple" | "blue";
  size?: "sm" | "md";
}

function Progress({
  value,
  tone = "purple",
  size = "sm",
  className,
  ...props
}: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div
      data-slot="progress"
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn(
        "w-full overflow-hidden rounded-full bg-[#ECEAF9]",
        size === "sm" ? "h-1.5" : "h-2.5",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "h-full rounded-full transition-all duration-500 ease-out",
          tone === "purple"
            ? "bg-gradient-to-r from-[#6C5CE7] via-[#7B6BF2] to-[#9888FC]"
            : "bg-gradient-to-r from-[#3D82F6] via-[#5697FA] to-[#74B1FD]"
        )}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

export { Progress };
