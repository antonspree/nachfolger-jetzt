"use client"

import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-full border border-transparent bg-clip-padding text-sm font-semibold tracking-[-0.01em] whitespace-nowrap transition-colors outline-none select-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/35 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--color-accent)] text-white shadow-sm hover:bg-[var(--color-accent-hover)]",
        outline:
          "border border-[var(--color-border)] bg-white text-[var(--color-text)] shadow-sm hover:bg-[var(--color-bg-elevated)]",
        secondary:
          "bg-[var(--color-bg-subtle)] text-[var(--color-text)] hover:bg-[var(--color-border)]",
        ghost:
          "rounded-lg hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-text)] aria-expanded:bg-[var(--color-bg-subtle)]",
        destructive:
          "bg-red-600 text-white hover:bg-red-700",
        link: "text-[var(--color-accent)] underline-offset-4 hover:underline rounded-none h-auto p-0 font-medium shadow-none",
      },
      size: {
        default: "h-10 gap-2 px-5 py-2.5 text-sm",
        xs: "h-7 gap-1 rounded-md px-2.5 text-xs",
        sm: "h-9 gap-1.5 rounded-full px-4 text-sm",
        lg: "h-12 gap-2 rounded-full px-6 text-sm",
        icon: "size-10 rounded-full",
        "icon-xs": "size-7 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-9 rounded-full",
        "icon-lg": "size-12 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
