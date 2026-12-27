import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";

/** Shared with `Textarea`: the two only differ by their element. */
export const CONTROL =
  "border-border-token focus-visible:border-foreground aria-invalid:border-destructive placeholder:text-muted-foreground duration-fast ease-out rounded-sm border bg-transparent px-3 py-2 transition-colors outline-none disabled:opacity-50";

export function Input({ className, ...props }: InputPrimitive.Props) {
  return <InputPrimitive data-slot="input" className={cn(CONTROL, className)} {...props} />;
}
