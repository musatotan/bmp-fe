"use client";

import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
import { Loader2 } from "lucide-react";

// Button variants using CVA - scalable and maintainable
const buttonVariants = cva(
  // Base styles - always applied
  "font-sans tracking-wide rounded-full border px-6 py-3 cursor-pointer inline-flex items-center justify-center gap-2 transition-colors duration-300 disabled:cursor-not-allowed border-brand-black",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-green text-brand-black hover:text-brand-white active:bg-brand-black active:text-brand-white",
        secondary:
          "bg-brand-white text-brand-black hover:bg-brand-green hover:text-brand-white active:bg-brand-black active:text-brand-white",
        outline:
          "bg-transparent text-brand-black hover:bg-brand-black hover:text-brand-white",
        ghost:
          "bg-transparent text-brand-black border-transparent hover:bg-brand-green/10",
      },
      size: {
        sm: "text-sm py-1.5 px-4",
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
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { children, className, variant, size, disabled, loading, ...props },
    ref
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        className={twMerge(
          buttonVariants({ variant, size, className }),
          isDisabled &&
            "bg-gray-400 text-gray-600 border-gray-400 hover:bg-gray-400 hover:text-gray-600 active:bg-gray-400 active:text-gray-600"
        )}
        disabled={isDisabled}
        {...props}
      >
        {loading && <Loader2 size={16} className="animate-spin" />}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
