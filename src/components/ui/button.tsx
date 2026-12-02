import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[background-color,color,box-shadow,transform] duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40 cursor-pointer active:translate-y-px",
  {
    variants: {
      mode: {
        white: "",
        red: "",
      },
      variant: {
        primary: "",
        secondary: "",
        outline: "",
        ghost: "",
      },
      size: {
        default: "h-11 px-6 text-[0.95rem]",
        sm: "h-9 px-4 text-sm",
        lg: "h-14 px-8 text-base md:text-lg",
        icon: "size-11 p-0",
      },
      fullWidth: {
        true: "w-full",
      },
    },
    compoundVariants: [
      { mode: "white", variant: "primary", class: "bg-primary text-primary-foreground shadow-soft hover:bg-primary-hover hover:shadow-lift" },
      { mode: "white", variant: "secondary", class: "bg-card text-foreground border border-border shadow-soft hover:border-foreground/30" },
      { mode: "white", variant: "outline", class: "bg-transparent text-foreground border border-foreground/25 hover:border-foreground hover:bg-foreground/[0.03]" },
      { mode: "white", variant: "ghost", class: "bg-transparent text-foreground hover:bg-foreground/5" },
      { mode: "red", variant: "primary", class: "bg-background text-primary hover:bg-white shadow-soft" },
      { mode: "red", variant: "secondary", class: "bg-white/10 text-white border border-white/40 hover:bg-white/20" },
      { mode: "red", variant: "outline", class: "bg-transparent text-white border border-white/50 hover:bg-white/10" },
      { mode: "red", variant: "ghost", class: "bg-transparent text-white hover:bg-white/10" },
    ],
    defaultVariants: {
      mode: "white",
      variant: "primary",
      size: "default",
      fullWidth: false,
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, mode, size, fullWidth, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot.Root : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, mode, size, fullWidth, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
