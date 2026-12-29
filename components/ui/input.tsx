import * as React from "react";
import { cn } from "cn";

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        "block text-xs font-semibold tracking-tight text-foreground/90",
        className
      )}
      {...props}
    />
  );
}

function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      className={cn(
        "flex h-11 w-full rounded-xl border border-input bg-[#FAF9FE] px-3.5 text-sm text-foreground transition-colors outline-none placeholder:text-muted-foreground/70 hover:border-primary/35 focus:border-primary focus:bg-white focus:ring-3 focus:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:focus:ring-destructive/15",
        className
      )}
      {...props}
    />
  );
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-[84px] w-full resize-none rounded-xl border border-input bg-[#FAF9FE] px-3.5 py-2.5 text-sm text-foreground transition-colors outline-none placeholder:text-muted-foreground/70 hover:border-primary/35 focus:border-primary focus:bg-white focus:ring-3 focus:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:focus:ring-destructive/15",
        className
      )}
      {...props}
    />
  );
}

export { Input, Label, Textarea };
