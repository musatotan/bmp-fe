"use client";

import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
import { type LucideIcon } from "lucide-react";

// Label variants using CVA
const labelVariants = cva(
  // Base styles
  "font-semibold text-brand-black",
  {
    variants: {
      size: {
        sm: "text-sm",
        md: "text-base",
        lg: "text-lg",
      },
      required: {
        true: "after:content-['*'] after:text-red-500 after:ml-1",
        false: "",
      },
    },
    defaultVariants: {
      size: "md",
      required: false,
    },
  }
);

interface LabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement>,
    VariantProps<typeof labelVariants> {
  icon?: LucideIcon;
  children: React.ReactNode;
}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ icon, children, className, size, required, ...props }, ref) => {
    return (
      <div className="flex items-center gap-2">
        {icon &&
          React.createElement(icon, {
            size: size === "sm" ? 16 : size === "lg" ? 24 : 20,
            className: "text-brand-orange",
          })}
        <label
          ref={ref}
          className={twMerge(labelVariants({ size, required }), className)}
          {...props}
        >
          {children}
        </label>
      </div>
    );
  }
);
Label.displayName = "Label";
