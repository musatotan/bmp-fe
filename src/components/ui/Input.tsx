"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { AlertCircle, Check, type LucideIcon } from "lucide-react";
import React from "react";
import { twMerge } from "tailwind-merge";
import { Label } from "./Label";
import { Message } from "./Message";

// Input variants using CVA - Professional Design System
const inputVariants = cva(
  // Base styles - always applied
  "font-sans rounded-full border-2 px-4 py-3 transition-colors duration-300 bg-brand-white text-brand-black outline-none w-full",
  {
    variants: {
      variant: {
        default:
          "border-brand-black/60 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20",
        error: "border-red-500 ring-2 ring-red-500/20",
        success: "border-brand-green ring-2 ring-brand-green/20",
      },
      size: {
        sm: "px-3 py-2 text-sm",
        md: "px-4 py-3 text-base",
        lg: "px-6 py-4 text-lg",
      },
      hasIcon: {
        true: "pr-12", // Space for right icon
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      hasIcon: false,
    },
  }
);

interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {
  label?: string;
  labelIcon?: LucideIcon;
  description?: string;
  error?: string;
  success?: boolean;
  successMessage?: string;
  helperText?: string;
  icon?: LucideIcon;
  isLoading?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      labelIcon,
      description,
      error,
      success,
      successMessage,
      helperText,
      icon,
      isLoading,
      className,
      variant,
      size,
      hasIcon,
      ...props
    },
    ref
  ) => {
    const inputId = React.useId();
    const errorId = error ? `${inputId}-error` : undefined;
    const descriptionId = description ? `${inputId}-description` : undefined;

    // Auto-determine variant and hasIcon
    const resolvedVariant = error
      ? "error"
      : success
      ? "success"
      : variant || "default";
    const showStateIcon = error || success;
    const showSpinner = isLoading && !error && !success;
    const resolvedHasIcon =
      hasIcon !== undefined ? hasIcon : !!icon || showStateIcon || showSpinner;

    return (
      <div className={twMerge("space-y-2", className)}>
        {/* Label with optional icon */}
        {label && (
          <Label htmlFor={inputId} icon={labelIcon} size={size}>
            {label}
          </Label>
        )}

        {/* Description */}
        {description && (
          <Message variant="helper" size={size} id={descriptionId}>
            {description}
          </Message>
        )}

        {/* Input with variants */}
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            data-testid={props.name ? `${props.name}-input` : undefined}
            className={inputVariants({
              variant: resolvedVariant,
              size,
              hasIcon: Boolean(resolvedHasIcon),
            })}
            aria-describedby={[errorId, descriptionId]
              .filter(Boolean)
              .join(" ")}
            aria-invalid={error ? "true" : "false"}
            {...props}
          />

          {/* State icons (error/success/loading) */}
          {showStateIcon && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5">
              {error ? (
                <AlertCircle size={20} className="text-red-500" />
              ) : (
                <Check size={20} className="text-brand-green" />
              )}
            </div>
          )}

          {/* Loading spinner */}
          {showSpinner && (
            <div
              className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5"
              data-testid="search-loading"
            >
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-brand-blue"></div>
            </div>
          )}
        </div>

        {/* Messages */}
        {error && (
          <Message
            variant="error"
            size={size}
            id={errorId}
            data-testid={props.name ? `${props.name}-error` : undefined}
          >
            {error}
          </Message>
        )}

        {success && successMessage && (
          <Message variant="success" size={size}>
            {successMessage}
          </Message>
        )}

        {helperText && !error && !success && (
          <Message variant="helper" size={size}>
            {helperText}
          </Message>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";
