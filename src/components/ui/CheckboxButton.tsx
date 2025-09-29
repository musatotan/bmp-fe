"use client";

import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
import { Check, Plus, AlertCircle } from "lucide-react";

// Icon size constants for consistency
const ICON_SIZES = {
  sm: 14,
  md: 16,
  lg: 18,
} as const;

// Helper function for variant resolution - reusable pattern
const resolveCheckboxVariant = (
  error?: boolean,
  checked?: boolean,
  defaultVariant?: "default" | "selected" | "error" | null
): "default" | "selected" | "error" => {
  if (error) return "error";
  if (checked) return "selected";
  return (defaultVariant as "default" | "selected" | "error") || "default";
};

// CheckboxButton variants using CVA - Following Figma Design
const checkboxButtonVariants = cva(
  // Base styles - matching Figma design exactly
  "inline-flex items-center justify-between gap-3 px-4 py-2 rounded-full border transition-all duration-200 cursor-pointer font-medium focus:outline-none focus:ring-2 focus:ring-brand-black/20",
  {
    variants: {
      variant: {
        default:
          "bg-brand-white border-brand-black text-brand-black hover:bg-gray-50",
        selected: "bg-brand-black border-brand-black text-brand-white",
        error: "bg-brand-white border-red-500 text-red-500",
      },
      size: {
        sm: "text-sm",
        md: "text-base",
        lg: "text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

interface CheckboxButtonProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof checkboxButtonVariants> {
  label: string;
  error?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export const CheckboxButton = React.forwardRef<
  HTMLInputElement,
  CheckboxButtonProps
>(
  (
    {
      label,
      error,
      variant,
      size,
      checked,
      onCheckedChange,
      onChange,
      className,
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const checkboxId = id || generatedId;

    // Auto-determine variant based on checked or defaultChecked
    const isChecked = checked ?? props.defaultChecked;
    const resolvedVariant = resolveCheckboxVariant(error, isChecked, variant);

    // Handle change events
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newChecked = e.target.checked;
      onCheckedChange?.(newChecked);
      onChange?.(e);
    };

    // Determine which icon to show - matching Figma exactly
    const getIcon = () => {
      const iconSize = ICON_SIZES[size || "md"];

      if (error)
        return <AlertCircle size={iconSize} className="text-current" />;
      if (isChecked) return <Check size={iconSize} className="text-current" />;
      // Default state shows Plus icon (like PayLater in Figma)
      return <Plus size={iconSize} className="text-current" />;
    };

    return (
      <div className="relative">
        <input
          ref={ref}
          type="checkbox"
          id={checkboxId}
          checked={checked}
          disabled={disabled}
          onChange={handleChange}
          className="sr-only" // Hidden but accessible
          aria-describedby={error ? `${checkboxId}-error` : undefined}
          data-testid={props.name ? `${props.name}-checkbox` : undefined}
          {...props}
        />

        <label
          htmlFor={checkboxId}
          className={twMerge(
            checkboxButtonVariants({
              variant: resolvedVariant,
              size,
            }),
            className
          )}
        >
          <div className="flex-1 text-left">
            <div className="font-medium">{label}</div>
          </div>

          <div className="flex-shrink-0 flex items-center justify-center">
            {getIcon()}
          </div>
        </label>
      </div>
    );
  }
);
CheckboxButton.displayName = "CheckboxButton";
