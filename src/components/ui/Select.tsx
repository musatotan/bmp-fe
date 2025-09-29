"use client";

import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
import { AlertCircle } from "lucide-react";

// Autocomplete Select variants using CVA - matching Input styling
const selectVariants = cva(
  // Base styles - exactly like Input component
  "font-sans rounded-full border-2 px-4 py-3 transition-colors duration-300 bg-brand-white text-brand-black outline-none w-full",
  {
    variants: {
      variant: {
        default:
          "border-brand-black focus:border-brand-green focus:ring-2 focus:ring-brand-green/20",
        error: "border-brand-error ring-2 ring-brand-error/20",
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
  isCustom?: boolean; // Flag for custom options
}

export interface SelectProps
  extends Omit<
      React.InputHTMLAttributes<HTMLInputElement>,
      "size" | "onChange" | "onBlur"
    >,
    VariantProps<typeof selectVariants> {
  placeholder?: string;
  options: SelectOption[];
  defaultValue?: string;
  disabled?: boolean;
  onChange?: (value: string) => void;
  onInputChange?: (inputValue: string) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  filterOptions?: boolean;
  allowCustom?: boolean; // Allow custom values not in options
  customPlaceholder?: string; // Placeholder for custom option
  error?: string | boolean; // Error state for styling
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
      onBlur,
      filterOptions = true,
      allowCustom = true,
      customPlaceholder = "Add custom value",
      error,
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
    const inputRef = React.useRef<HTMLInputElement>(null);
    const [isOpen, setIsOpen] = React.useState(false);
    const [selectedIndex, setSelectedIndex] = React.useState(-1);

    // Combine refs for external and internal use
    React.useImperativeHandle(ref, () => inputRef.current!, []);

    // Auto-determine variant based on error state
    const resolvedVariant = error ? "error" : variant || "default";

    // Determine if error icon should be shown
    const showErrorIcon = !!error;
    const resolvedHasIcon = showErrorIcon;

    // Filter options based on current input - no dependencies needed as we read from ref
    const getFilteredOptions = React.useCallback(() => {
      const getCurrentInputValue = () => inputRef.current?.value || "";
      const currentValue = getCurrentInputValue();
      const filtered = options.filter((option) => {
        return (
          !filterOptions ||
          !currentValue.trim() ||
          option.label.toLowerCase().includes(currentValue.toLowerCase())
        );
      });

      // Add custom option if allowCustom is true and input doesn't match any existing option
      if (
        allowCustom &&
        currentValue.trim() &&
        !options.some(
          (option) => option.label.toLowerCase() === currentValue.toLowerCase()
        )
      ) {
        filtered.push({
          value: currentValue.trim(),
          label: `${customPlaceholder}: "${currentValue.trim()}"`,
          isCustom: true,
        } as SelectOption & { isCustom?: boolean });
      }

      return filtered;
    }, [options, filterOptions, allowCustom, customPlaceholder]);

    // Handle input change - show/hide dropdown based on input
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setSelectedIndex(-1); // Reset selection when typing

      // Show dropdown when user types, hide when empty
      setIsOpen(newValue.trim().length > 0);

      onInputChange?.(newValue);

      // Check if there's an exact match in predefined options
      const exactMatch = options.find(
        (opt) => opt.label.toLowerCase() === newValue.toLowerCase()
      );

      // If exact match exists, use its value; otherwise use the input value (custom)
      onChange?.(exactMatch ? exactMatch.value : newValue);
    };

    // Handle option selection
    const handleOptionSelect = (option: SelectOption) => {
      if (disabled || option.disabled) return;

      // For custom options, use the actual input value, not the formatted label
      const displayValue = option.isCustom ? option.value : option.label;
      const actualValue = option.value;

      // Update input value directly on the element (uncontrolled)
      if (inputRef.current) {
        inputRef.current.value = displayValue;
      }

      setSelectedIndex(-1); // Reset selection

      // Hide dropdown
      setIsOpen(false);

      onChange?.(actualValue);

      // Focus back to input
      if (inputRef.current) {
        inputRef.current.focus();
      }
    };

    // Close dropdown when clicking outside
    React.useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
        }
      };

      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Handle keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (disabled) return;

      const currentFiltered = getFilteredOptions();

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          if (!isOpen) {
            setIsOpen(true);
            setSelectedIndex(0);
          } else {
            setSelectedIndex((prevIndex) =>
              prevIndex < currentFiltered.length - 1 ? prevIndex + 1 : 0
            );
          }
          break;
        case "ArrowUp":
          e.preventDefault();
          if (!isOpen) {
            setIsOpen(true);
            setSelectedIndex(currentFiltered.length - 1);
          } else {
            setSelectedIndex((prevIndex) =>
              prevIndex > 0 ? prevIndex - 1 : currentFiltered.length - 1
            );
          }
          break;
        case "Enter":
          e.preventDefault();
          if (isOpen && selectedIndex >= 0 && currentFiltered[selectedIndex]) {
            handleOptionSelect(currentFiltered[selectedIndex]);
          }
          break;
        case "Escape":
          setIsOpen(false);
          setSelectedIndex(-1);
          break;
        case "Tab":
          setIsOpen(false);
          setSelectedIndex(-1);
          break;
      }
    };

    return (
      <div className={twMerge("space-y-2", className)}>
        {/* Autocomplete Input with variants */}
        <div className="relative" ref={containerRef}>
          <input
            ref={inputRef}
            id={selectId}
            type="text"
            defaultValue={defaultValue}
            placeholder={placeholder}
            disabled={disabled}
            onChange={handleInputChange}
            onBlur={(e) => {
              // Close dropdown on blur unless clicking inside dropdown
              setTimeout(() => setIsOpen(false), 150);
              onBlur?.(e);
            }}
            onKeyDown={handleKeyDown}
            className={selectVariants({
              variant: resolvedVariant,
              size,
              hasIcon: resolvedHasIcon,
            })}
            role="combobox"
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            aria-controls={`${selectId}-listbox`}
            data-testid={props.name ? `${props.name}-input` : undefined}
            aria-describedby=""
            aria-invalid={error ? "true" : "false"}
            autoComplete="off"
            {...props}
          />

          {/* Error Icon - matching Input component */}
          {showErrorIcon && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5">
              <AlertCircle size={20} className="text-brand-error" />
            </div>
          )}

          {/* Dropdown */}
          {isOpen && (
            <div
              ref={dropdownRef}
              id={`${selectId}-listbox`}
              role="listbox"
              className={dropdownVariants({ size })}
            >
              {getFilteredOptions().map(
                (option: SelectOption, index: number) => {
                  const currentValue = inputRef.current?.value || "";
                  return (
                    <div
                      key={`${option.value}-${index}-${
                        option.isCustom ? "custom" : "option"
                      }`}
                      className={twMerge(
                        optionVariants({
                          variant:
                            index === selectedIndex
                              ? "selected"
                              : currentValue === option.label ||
                                (option.isCustom &&
                                  currentValue === option.value)
                              ? "selected"
                              : "default",
                          size,
                        }),
                        option.disabled && "opacity-50 cursor-not-allowed",
                        // Keyboard highlight with distinct styling
                        index === selectedIndex &&
                          "bg-blue-50 border-l-2 border-blue-500",
                        // Custom option styling
                        option.isCustom &&
                          "border-l-2 border-green-500 bg-green-50 font-medium"
                      )}
                      onClick={() =>
                        !option.disabled && handleOptionSelect(option)
                      }
                      role="option"
                      aria-selected={index === selectedIndex}
                    >
                      <span className={option.isCustom ? "text-green-700" : ""}>
                        {option.label}
                      </span>
                      {option.isCustom && (
                        <span className="text-xs text-green-600 ml-2">
                          ✓ Custom
                        </span>
                      )}
                    </div>
                  );
                }
              )}

              {/* No results message */}
              {(() => {
                const currentFiltered = getFilteredOptions();
                const currentValue = inputRef.current?.value || "";
                return (
                  currentFiltered.length === 0 &&
                  currentValue.trim() && (
                    <div className="px-4 py-3 text-gray-500 text-sm">
                      No matches found for &ldquo;{currentValue}&rdquo;
                    </div>
                  )
                );
              })()}
            </div>
          )}
        </div>
      </div>
    );
  }
);
Select.displayName = "Select";
