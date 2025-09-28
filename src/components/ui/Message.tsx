"use client";

import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";

// Message variants using CVA - simplified without icons
const messageVariants = cva(
  // Base styles
  "text-sm",
  {
    variants: {
      variant: {
        error: "text-red-500",
        success: "text-brand-green",
        warning: "text-yellow-600",
        info: "text-gray-600",
        helper: "text-gray-600",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base",
      },
    },
    defaultVariants: {
      variant: "helper",
      size: "md",
    },
  }
);

interface MessageProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof messageVariants> {
  children: React.ReactNode;
}

export const Message = React.forwardRef<HTMLDivElement, MessageProps>(
  ({ children, className, variant, size, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={twMerge(messageVariants({ variant, size }), className)}
        role={variant === "error" ? "alert" : undefined}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Message.displayName = "Message";
