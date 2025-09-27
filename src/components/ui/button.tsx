import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";

// Button variants using CVA - scalable and maintainable
const buttonVariants = cva(
  // Base styles - always applied
  "font-sans tracking-wide rounded-full border px-6 py-3 cursor-pointer inline-flex items-center justify-center gap-2 transition-colors duration-300 disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-green text-brand-black border-brand-green hover:text-brand-white active:bg-brand-black active:text-brand-white active:border-brand-black",
        secondary:
          "bg-brand-white text-brand-black border-brand-black hover:bg-brand-green hover:text-brand-white active:bg-brand-black active:text-brand-white active:border-brand-black",
        outline:
          "bg-transparent text-brand-black border-brand-black hover:bg-brand-black hover:text-brand-white",
        ghost:
          "bg-transparent text-brand-black border-transparent hover:bg-brand-green/10",
      },
      size: {
        sm: "text-sm py-2 px-4",
        md: "text-base py-3 px-6",
        lg: "text-lg py-4 px-8",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, className, variant, size, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={twMerge(
          buttonVariants({ variant, size, className }),
          disabled &&
            "bg-gray-400 text-gray-600 border-gray-400 hover:bg-gray-400 hover:text-gray-600 active:bg-gray-400 active:text-gray-600"
        )}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
