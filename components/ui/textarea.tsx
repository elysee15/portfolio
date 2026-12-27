import { Field } from "@base-ui/react/field";
import { cn } from "cn";

import { CONTROL } from "./input";

interface TextareaProps extends Omit<Field.Control.Props, "render" | "className"> {
  className?: string;
  rows?: number;
}

export function Textarea({ className, rows = 6, ...props }: TextareaProps) {
  return (
    <Field.Control
      data-slot="textarea"
      className={cn(CONTROL, className)}
      render={<textarea rows={rows} />}
      {...props}
    />
  );
}
