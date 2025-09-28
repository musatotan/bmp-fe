"use client";

import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";

// Autocomplete Select variants using CVA - matching Input styling
const selectVariants = cva(
  // Base styles - exactly like Input component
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
        true: "pr-12",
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

// Dropdown variants - matching Figma design exactly
const dropdownVariants = cva(
  "absolute top-full left-0 right-0 mt-2 bg-brand-white border-1 border-brand-black rounded-2xl shadow-2xl z-50 max-h-48 overflow-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]",
  {
    variants: {
      size: {
        sm: "py-2",
        md: "py-3",
        lg: "py-4",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

// Option variants - matching Figma design
const optionVariants = cva(
  "px-4 py-3 cursor-pointer flex items-center justify-between transition-colors duration-150 font-medium text-brand-black",
  {
    variants: {
      variant: {
        default: "hover:bg-gray-50",
        selected: "bg-gray-100",
      },
      size: {
        sm: "px-3 py-2 text-sm",
        md: "px-4 py-3 text-base",
        lg: "px-6 py-4 text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps
  extends Omit<
      React.InputHTMLAttributes<HTMLInputElement>,
      "size" | "onChange"
    >,
    VariantProps<typeof selectVariants> {
  placeholder?: string;
  options: SelectOption[];
  defaultValue?: string;
  disabled?: boolean;
  onChange?: (value: string) => void;
  onInputChange?: (inputValue: string) => void;
  filterOptions?: boolean;
}

export const Select = React.forwardRef<HTMLInputElement, SelectProps>(
  (
    {
      placeholder = "Start typing to match your address",
      options,
      defaultValue,
      disabled,
      onChange,
      onInputChange,
      filterOptions = true,
      className,
      variant,
      size,
      ...props
    },
    ref
  ) => {
    const selectId = React.useId();
    const containerRef = React.useRef<HTMLDivElement>(null);
    const dropdownRef = React.useRef<HTMLDivElement>(null);

    // Auto-determine variant
    const resolvedVariant = variant || "default";

    // Handle input change - show/hide dropdown based on input
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;

      // Show/hide dropdown based on input text
      if (dropdownRef.current) {
        dropdownRef.current.style.display =
          newValue.trim().length > 0 ? "block" : "none";
      }

      onInputChange?.(newValue);

      // Check if there's an exact match
      const exactMatch = options.find((opt) => opt.label === newValue);
      onChange?.(exactMatch ? exactMatch.value : newValue);
    };

    // Handle option selection
    const handleOptionSelect = (option: SelectOption) => {
      if (disabled || option.disabled) return;

      // Set input value directly
      if (ref && typeof ref !== "function" && ref.current) {
        ref.current.value = option.label;
      }

      // Hide dropdown
      if (dropdownRef.current) {
        dropdownRef.current.style.display = "none";
      }

      onChange?.(option.value);

      // Focus back to input
      if (ref && typeof ref !== "function" && ref.current) {
        ref.current.focus();
      }
    };

    // Close dropdown when clicking outside
    React.useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(event.target as Node)
        ) {
          if (dropdownRef.current) {
            dropdownRef.current.style.display = "none";
          }
        }
      };

      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Handle keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (disabled) return;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          if (dropdownRef.current) {
            dropdownRef.current.style.display = "block";
          }
          break;
        case "Escape":
          if (dropdownRef.current) {
            dropdownRef.current.style.display = "none";
          }
          break;
        case "ArrowUp":
          e.preventDefault();
          if (dropdownRef.current) {
            dropdownRef.current.style.display = "block";
          }
          break;
      }
    };

    return (
      <div className={twMerge("space-y-2", className)}>
        {/* Autocomplete Input with variants */}
        <div className="relative" ref={containerRef}>
          <input
            ref={ref}
            id={selectId}
            type="text"
            defaultValue={defaultValue}
            placeholder={placeholder}
            disabled={disabled}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            className={selectVariants({
              variant: resolvedVariant,
              size,
              hasIcon: false,
            })}
            role="combobox"
            aria-expanded={false}
            aria-haspopup="listbox"
            aria-controls={`${selectId}-listbox`}
            aria-describedby=""
            aria-invalid="false"
            autoComplete="off"
            {...props}
          />

          {/* Dropdown */}
          <div
            ref={dropdownRef}
            id={`${selectId}-listbox`}
            role="listbox"
            className={dropdownVariants({ size })}
            style={{ display: "none" }}
          >
            {options
              .filter((option) => {
                const currentValue =
                  ref && typeof ref !== "function" && ref.current
                    ? ref.current.value
                    : "";
                return (
                  !filterOptions ||
                  !currentValue.trim() ||
                  option.label
                    .toLowerCase()
                    .includes(currentValue.toLowerCase())
                );
              })
              .map((option: SelectOption) => (
                <div
                  key={option.value}
                  className={twMerge(
                    optionVariants({
                      variant: "default",
                      size,
                    }),
                    option.disabled && "opacity-50 cursor-not-allowed"
                  )}
                  onClick={() => !option.disabled && handleOptionSelect(option)}
                  role="option"
                  aria-selected={false}
                >
                  <span>{option.label}</span>
                </div>
              ))}
          </div>
        </div>
      </div>
    );
  }
);
Select.displayName = "Select";
