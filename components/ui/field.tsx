import { Field as FieldPrimitive } from "@base-ui/react/field";
import type { ReactNode } from "react";

interface FieldProps {
  label: string;
  /** Help under the control, e.g. a character count. */
  description?: string;
  /** Its presence marks the control invalid. */
  error?: string;
  disabled?: boolean;
  /** One `Input` or `Textarea`. */
  children: ReactNode;
}

/** Label, control and messages. Base UI wires the ids and the ARIA attributes. */
export function Field({ label, description, error, disabled, children }: FieldProps) {
  return (
    <FieldPrimitive.Root
      data-slot="field"
      invalid={Boolean(error)}
      disabled={disabled}
      className="flex flex-col gap-1.5"
    >
      <FieldPrimitive.Label className="text-meta">{label}</FieldPrimitive.Label>
      {children}
      {description || error ? (
        <div className="text-meta text-muted-foreground flex justify-between gap-4">
          {description ? (
            <FieldPrimitive.Description render={<span />}>{description}</FieldPrimitive.Description>
          ) : null}
          {error ? (
            <FieldPrimitive.Error match render={<span />} className="text-destructive">
              {error}
            </FieldPrimitive.Error>
          ) : null}
        </div>
      ) : null}
    </FieldPrimitive.Root>
  );
}
