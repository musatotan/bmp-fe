"use client";

import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
import { AlertCircle, CheckCircle, Info, type LucideIcon } from "lucide-react";

// Message variants using CVA
const messageVariants = cva(
  // Base styles
  "text-sm flex items-center gap-2",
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
  icon?: LucideIcon | boolean;
}

const defaultIcons: Record<string, LucideIcon> = {
  error: AlertCircle,
  success: CheckCircle,
  warning: AlertCircle,
  info: Info,
};

export const Message = React.forwardRef<HTMLDivElement, MessageProps>(
  ({ children, className, variant, size, icon, ...props }, ref) => {
    const showIcon = icon !== false;
    const IconComponent =
      typeof icon === "function" ? icon : variant && defaultIcons[variant];

    return (
      <div
        ref={ref}
        className={twMerge(messageVariants({ variant, size }), className)}
        role={variant === "error" ? "alert" : undefined}
        {...props}
      >
        {showIcon && IconComponent && (
          <IconComponent
            size={size === "sm" ? 14 : size === "lg" ? 18 : 16}
            className="flex-shrink-0"
          />
        )}
        <span>{children}</span>
      </div>
    );
  }
);
Message.displayName = "Message";
