import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

import { UNDERLINE } from "./text-link";

const buttonVariants = cva(
  "duration-fast ease-out inline-flex shrink-0 items-center justify-center gap-2 rounded-sm border border-transparent whitespace-nowrap transition-[color,background-color,border-color,opacity,scale] active:scale-[0.96] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        outline: "border-border-token hover:bg-hover",
        ghost: "text-muted-foreground hover:text-foreground",
        link: `${UNDERLINE} active:scale-100`,
      },
      size: {
        default: "px-4 py-2",
        /** 44px, the touch target. Needs an `aria-label`. */
        icon: "size-11",
      },
    },
    compoundVariants: [{ variant: "link", size: "default", className: "border-0 p-0" }],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
