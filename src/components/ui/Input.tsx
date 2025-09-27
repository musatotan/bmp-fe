import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
import { Check, AlertCircle, type LucideIcon } from "lucide-react";

// Input variants using CVA - Professional Design System
const inputVariants = cva(
  // Base styles - always applied
  "font-sans rounded-full border-2 px-4 py-3 transition-colors duration-300 bg-brand-white text-brand-black outline-none w-full",
  {
    variants: {
      variant: {
        default:
          "border-brand-black focus:border-brand-green focus:ring-2 focus:ring-brand-green/20",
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
  error?: string;
  success?: boolean;
  icon?: LucideIcon;
  preContent?: React.ReactNode;
  postContent?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      success,
      icon,
      preContent,
      postContent,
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

    // Auto-determine variant and hasIcon
    const resolvedVariant = error
      ? "error"
      : success
      ? "success"
      : variant || "default";
    const showStateIcon = error || success;
    const resolvedHasIcon =
      hasIcon !== undefined ? hasIcon : !!icon || showStateIcon;

    return (
      <div className={twMerge("space-y-2", className)}>
        {/* Label with optional icon */}
        {label && (
          <div className="flex items-center gap-2">
            {icon &&
              React.createElement(icon, {
                size: 20,
                className: "text-brand-orange",
              })}
            <label
              htmlFor={inputId}
              className="text-base font-semibold text-brand-black"
            >
              {label}
            </label>
          </div>
        )}

        {/* Pre-content (helper text) */}
        {preContent && (
          <div className="text-sm text-gray-600">{preContent}</div>
        )}

        {/* Input with variants */}
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            className={inputVariants({
              variant: resolvedVariant,
              size,
              hasIcon: Boolean(resolvedHasIcon),
            })}
            aria-describedby={errorId}
            aria-invalid={error ? "true" : "false"}
            {...props}
          />

          {/* State icons (error/success) */}
          {showStateIcon && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5">
              {error ? (
                <AlertCircle size={20} className="text-red-500" />
              ) : (
                <Check size={20} className="text-brand-green" />
              )}
            </div>
          )}
        </div>

        {/* Error message or post content */}
        {error ? (
          <div className="text-sm text-red-500" id={errorId} role="alert">
            {error}
          </div>
        ) : postContent ? (
          <div className="text-sm text-gray-600">{postContent}</div>
        ) : null}
      </div>
    );
  }
);
Input.displayName = "Input";
