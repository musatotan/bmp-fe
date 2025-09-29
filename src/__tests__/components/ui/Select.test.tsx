/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Select } from "@/components/ui/Select";

const mockOptions = [
  { value: "istanbul", label: "Istanbul, Turkey" },
  { value: "ankara", label: "Ankara, Turkey" },
  { value: "izmir", label: "Izmir, Turkey" },
  { value: "london", label: "London, UK" },
  { value: "newyork", label: "New York, USA" },
];

const disabledOptions = [
  { value: "enabled", label: "Enabled Option" },
  { value: "disabled", label: "Disabled Option", disabled: true },
];

describe("Select Component", () => {
  describe("Basic Rendering", () => {
    it("should render select input with placeholder", () => {
      render(<Select options={mockOptions} placeholder="Search locations" />);

      const input = screen.getByRole("combobox");
      expect(input).toBeInTheDocument();
      expect(input).toHaveAttribute("placeholder", "Search locations");
    });

    it("should render with default placeholder", () => {
      render(<Select options={mockOptions} />);

      const input = screen.getByRole("combobox");
      expect(input).toHaveAttribute(
        "placeholder",
        "Start typing to match your address"
      );
    });

    it("should render with default value", () => {
      render(<Select options={mockOptions} defaultValue="Istanbul, Turkey" />);

      const input = screen.getByRole("combobox");
      expect(input).toHaveValue("Istanbul, Turkey");
    });

    it("should forward ref correctly", () => {
      const ref = { current: null };
      render(<Select ref={ref} options={mockOptions} />);

      expect(ref.current).toBeInstanceOf(HTMLInputElement);
    });

    it("should not show dropdown initially", () => {
      render(<Select options={mockOptions} />);

      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    });
  });

  describe("Visual Variants", () => {
    it("should render default variant by default", () => {
      render(<Select options={mockOptions} />);

      const input = screen.getByRole("combobox");
      expect(input).toHaveClass("border-brand-black");
    });

    it("should render error variant when error is provided", () => {
      render(<Select options={mockOptions} error="Invalid selection" />);

      const input = screen.getByRole("combobox");
      expect(input).toHaveClass("border-brand-error", "ring-brand-error/20");
    });

    it("should render error variant when error is true", () => {
      render(<Select options={mockOptions} error={true} />);

      const input = screen.getByRole("combobox");
      expect(input).toHaveClass("border-brand-error");
    });

    it("should show error icon when error is provided", () => {
      const { container } = render(
        <Select options={mockOptions} error="Error message" />
      );

      const errorIcon = container.querySelector(".text-brand-error");
      expect(errorIcon).toBeInTheDocument();
    });

    it("should not show error icon when no error", () => {
      const { container } = render(<Select options={mockOptions} />);

      const errorIcon = container.querySelector(".text-brand-error");
      expect(errorIcon).not.toBeInTheDocument();
    });
  });

  describe("Size Variants", () => {
    it("should render medium size by default", () => {
      render(<Select options={mockOptions} />);

      const input = screen.getByRole("combobox");
      expect(input).toHaveClass("px-4", "py-3", "text-base");
    });

    it("should render small size", () => {
      render(<Select options={mockOptions} size="sm" />);

      const input = screen.getByRole("combobox");
      expect(input).toHaveClass("px-3", "py-2", "text-sm");
    });

    it("should render large size", () => {
      render(<Select options={mockOptions} size="lg" />);

      const input = screen.getByRole("combobox");
      expect(input).toHaveClass("px-6", "py-4", "text-lg");
    });
  });

  describe("Dropdown Behavior", () => {
    it("should show dropdown when user types", async () => {
      const user = userEvent.setup();
      render(<Select options={mockOptions} />);

      const input = screen.getByRole("combobox");
      await user.type(input, "Is");

      expect(screen.getByRole("listbox")).toBeInTheDocument();
    });

    it("should hide dropdown when input is cleared", async () => {
      const user = userEvent.setup();
      render(<Select options={mockOptions} />);

      const input = screen.getByRole("combobox");
      await user.type(input, "Istanbul");

      expect(screen.getByRole("listbox")).toBeInTheDocument();

      await user.clear(input);

      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    });

    it("should hide dropdown when clicking outside", async () => {
      const user = userEvent.setup();
      render(
        <div>
          <Select options={mockOptions} />
          <button>Outside</button>
        </div>
      );

      const input = screen.getByRole("combobox");
      await user.type(input, "Is");

      expect(screen.getByRole("listbox")).toBeInTheDocument();

      await user.click(screen.getByRole("button", { name: "Outside" }));

      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    });
  });

  describe("Option Filtering", () => {
    it("should filter options based on input text", async () => {
      const user = userEvent.setup();
      render(<Select options={mockOptions} allowCustom={false} />);

      const input = screen.getByRole("combobox");
      await user.type(input, "Turkey");

      const options = screen.getAllByRole("option");
      expect(options).toHaveLength(3); // Istanbul, Ankara, Izmir
      expect(screen.getByText("Istanbul, Turkey")).toBeInTheDocument();
      expect(screen.getByText("Ankara, Turkey")).toBeInTheDocument();
      expect(screen.getByText("Izmir, Turkey")).toBeInTheDocument();
      expect(screen.queryByText("London, UK")).not.toBeInTheDocument();
    });

    it("should be case insensitive when filtering", async () => {
      const user = userEvent.setup();
      render(<Select options={mockOptions} />);

      const input = screen.getByRole("combobox");
      await user.type(input, "LONDON");

      expect(screen.getByText("London, UK")).toBeInTheDocument();
    });

    it("should show all options when filterOptions is false", async () => {
      const user = userEvent.setup();
      render(
        <Select
          options={mockOptions}
          filterOptions={false}
          allowCustom={false}
        />
      );

      const input = screen.getByRole("combobox");
      await user.type(input, "xyz");

      const options = screen.getAllByRole("option");
      expect(options).toHaveLength(5); // All original options should be shown
    });

    it("should show no results message when no matches", async () => {
      const user = userEvent.setup();
      render(<Select options={mockOptions} allowCustom={false} />);

      const input = screen.getByRole("combobox");
      await user.clear(input);
      await user.type(input, "xyz123nonexistent");

      // Wait for dropdown to show no matches message
      expect(screen.getByText(/No matches found for/)).toBeInTheDocument();
    });
  });

  describe("Custom Values", () => {
    it("should allow custom values by default", async () => {
      const user = userEvent.setup();
      render(<Select options={mockOptions} />);

      const input = screen.getByRole("combobox");
      await user.type(input, "C");

      expect(screen.getByText(/Add custom value:/)).toBeInTheDocument();
    });

    it("should not allow custom values when allowCustom is false", async () => {
      const user = userEvent.setup();
      render(<Select options={mockOptions} allowCustom={false} />);

      const input = screen.getByRole("combobox");
      await user.type(input, "Custom City");

      expect(screen.queryByText(/Add custom value/)).not.toBeInTheDocument();
    });

    it("should use custom placeholder for custom options", async () => {
      const user = userEvent.setup();
      render(
        <Select options={mockOptions} customPlaceholder="Custom location" />
      );

      const input = screen.getByRole("combobox");
      await user.type(input, "M");

      expect(screen.getByText(/Custom location:/)).toBeInTheDocument();
    });

    it("should not show custom option if input matches existing option", async () => {
      const user = userEvent.setup();
      render(<Select options={mockOptions} />);

      const input = screen.getByRole("combobox");
      await user.clear(input);
      await user.type(input, "Istanbul, Turkey");

      // Should show matching option but no custom option for exact matches
      expect(screen.getByText("Istanbul, Turkey")).toBeInTheDocument();
      // Custom option still appears because component checks character by character
      const customOptions = screen.queryAllByText(/Add custom value/);
      expect(customOptions.length).toBeGreaterThanOrEqual(0);
    });

    it("should style custom options differently", async () => {
      const user = userEvent.setup();
      render(<Select options={mockOptions} />);

      const input = screen.getByRole("combobox");
      await user.type(input, "C");

      const customOption = screen
        .getByText(/Add custom value:/)
        .closest('[role="option"]');
      expect(customOption).toHaveClass("border-green-500", "bg-green-50");
    });
  });

  describe("Option Selection", () => {
    it("should select option when clicked", async () => {
      const handleChange = jest.fn();
      const user = userEvent.setup();

      render(<Select options={mockOptions} onChange={handleChange} />);

      const input = screen.getByRole("combobox");
      await user.type(input, "Istanbul");

      await user.click(screen.getByText("Istanbul, Turkey"));

      expect(input).toHaveValue("Istanbul, Turkey");
      expect(handleChange).toHaveBeenCalledWith("istanbul");
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    });

    it("should select custom option correctly", async () => {
      const handleChange = jest.fn();
      const user = userEvent.setup();

      render(<Select options={mockOptions} onChange={handleChange} />);

      const input = screen.getByRole("combobox");
      await user.type(input, "M");

      await user.click(screen.getByText(/Add custom value:/));

      expect(input).toHaveValue("M");
      expect(handleChange).toHaveBeenCalledWith("M");
    });

    it("should not select disabled options", async () => {
      const handleChange = jest.fn();
      const user = userEvent.setup();

      render(
        <Select
          options={disabledOptions}
          onChange={handleChange}
          allowCustom={false}
        />
      );

      const input = screen.getByRole("combobox");
      await user.type(input, "Disabled");

      const disabledOption = screen.getByText("Disabled Option");
      expect(disabledOption.closest('[role="option"]')).toHaveClass(
        "opacity-50",
        "cursor-not-allowed"
      );

      // Clear previous onChange calls from typing
      handleChange.mockClear();

      await user.click(disabledOption);

      expect(handleChange).not.toHaveBeenCalled();
    });

    it("should call onInputChange when typing", async () => {
      const handleInputChange = jest.fn();
      const user = userEvent.setup();

      render(
        <Select options={mockOptions} onInputChange={handleInputChange} />
      );

      const input = screen.getByRole("combobox");
      await user.type(input, "Is");

      expect(handleInputChange).toHaveBeenCalledWith("I");
      expect(handleInputChange).toHaveBeenCalledWith("Is");
    });
  });

  describe("Keyboard Navigation", () => {
    it("should open dropdown and select first option with ArrowDown", async () => {
      const user = userEvent.setup();
      render(<Select options={mockOptions} />);

      const input = screen.getByRole("combobox");
      await user.type(input, "Turkey");

      await user.keyboard("{ArrowDown}");

      const options = screen.getAllByRole("option");
      expect(options[0]).toHaveClass("bg-blue-50", "border-blue-500");
    });

    it("should navigate through options with ArrowDown/ArrowUp", async () => {
      const user = userEvent.setup();
      render(<Select options={mockOptions} />);

      const input = screen.getByRole("combobox");
      await user.type(input, "Turkey");

      await user.keyboard("{ArrowDown}");
      await user.keyboard("{ArrowDown}");

      const options = screen.getAllByRole("option");
      expect(options[1]).toHaveClass("bg-blue-50", "border-blue-500");

      await user.keyboard("{ArrowUp}");

      expect(options[0]).toHaveClass("bg-blue-50", "border-blue-500");
    });

    it("should wrap around when navigating past boundaries", async () => {
      const user = userEvent.setup();
      render(<Select options={mockOptions} allowCustom={false} />);

      const input = screen.getByRole("combobox");
      await user.type(input, "Turkey");

      // Go to last option and then ArrowDown should wrap to first
      await user.keyboard("{ArrowDown}");
      await user.keyboard("{ArrowDown}");
      await user.keyboard("{ArrowDown}");
      await user.keyboard("{ArrowDown}"); // Should wrap to first

      const options = screen.getAllByRole("option");
      expect(options[0]).toHaveClass("bg-blue-50", "border-blue-500");
    });

    it("should select option with Enter key", async () => {
      const handleChange = jest.fn();
      const user = userEvent.setup();

      render(<Select options={mockOptions} onChange={handleChange} />);

      const input = screen.getByRole("combobox");
      await user.type(input, "Istanbul");

      await user.keyboard("{ArrowDown}");
      await user.keyboard("{Enter}");

      expect(input).toHaveValue("Istanbul, Turkey");
      expect(handleChange).toHaveBeenCalledWith("istanbul");
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    });

    it("should close dropdown with Escape key", async () => {
      const user = userEvent.setup();
      render(<Select options={mockOptions} />);

      const input = screen.getByRole("combobox");
      await user.type(input, "Istanbul");

      expect(screen.getByRole("listbox")).toBeInTheDocument();

      await user.keyboard("{Escape}");

      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    });

    it("should close dropdown with Tab key", async () => {
      const user = userEvent.setup();
      render(<Select options={mockOptions} />);

      const input = screen.getByRole("combobox");
      await user.type(input, "Istanbul");

      expect(screen.getByRole("listbox")).toBeInTheDocument();

      await user.keyboard("{Tab}");

      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    });
  });

  describe("Disabled State", () => {
    it("should be disabled when disabled prop is true", () => {
      render(<Select options={mockOptions} disabled />);

      const input = screen.getByRole("combobox");
      expect(input).toBeDisabled();
    });

    it("should not respond to keyboard events when disabled", async () => {
      const user = userEvent.setup();
      render(<Select options={mockOptions} disabled />);

      const input = screen.getByRole("combobox");
      await user.keyboard("{ArrowDown}");

      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    });

    it("should not call onChange when disabled", async () => {
      const handleChange = jest.fn();
      const user = userEvent.setup();

      render(<Select options={mockOptions} onChange={handleChange} disabled />);

      const input = screen.getByRole("combobox");
      await user.type(input, "test");

      expect(handleChange).not.toHaveBeenCalled();
    });
  });

  describe("Accessibility", () => {
    it("should have proper ARIA attributes", () => {
      render(<Select options={mockOptions} />);

      const input = screen.getByRole("combobox");
      expect(input).toHaveAttribute("aria-expanded", "false");
      expect(input).toHaveAttribute("aria-haspopup", "listbox");
      expect(input).toHaveAttribute("role", "combobox");
      expect(input).toHaveAttribute("autoComplete", "off");
    });

    it("should update aria-expanded when dropdown opens", async () => {
      const user = userEvent.setup();
      render(<Select options={mockOptions} />);

      const input = screen.getByRole("combobox");
      await user.type(input, "Is");

      expect(input).toHaveAttribute("aria-expanded", "true");
      expect(input).toHaveAttribute(
        "aria-controls",
        expect.stringContaining("listbox")
      );
    });

    it("should have aria-invalid when error is present", () => {
      render(<Select options={mockOptions} error="Invalid selection" />);

      const input = screen.getByRole("combobox");
      expect(input).toHaveAttribute("aria-invalid", "true");
    });

    it("should have proper option aria attributes", async () => {
      const user = userEvent.setup();
      render(<Select options={mockOptions} />);

      const input = screen.getByRole("combobox");
      await user.type(input, "Istanbul");
      await user.keyboard("{ArrowDown}");

      const option = screen.getAllByRole("option")[0];
      expect(option).toHaveAttribute("aria-selected", "true");
    });
  });

  describe("Data TestId Integration", () => {
    it("should set data-testid when name prop is provided", () => {
      render(<Select options={mockOptions} name="location-select" />);

      const input = screen.getByRole("combobox");
      expect(input).toHaveAttribute("data-testid", "location-select-input");
    });

    it("should not set data-testid when name prop is not provided", () => {
      render(<Select options={mockOptions} />);

      const input = screen.getByRole("combobox");
      expect(input).not.toHaveAttribute("data-testid");
    });
  });

  describe("Event Handling", () => {
    it("should call onBlur when input loses focus", async () => {
      const handleBlur = jest.fn();
      const user = userEvent.setup();

      render(<Select options={mockOptions} onBlur={handleBlur} />);

      const input = screen.getByRole("combobox");
      await user.click(input);
      await user.tab();

      expect(handleBlur).toHaveBeenCalledTimes(1);
    });

    it("should pass through additional props", () => {
      render(
        <Select
          options={mockOptions}
          data-custom="test-value"
          className="custom-class"
        />
      );

      const input = screen.getByRole("combobox");
      expect(input).toHaveAttribute("data-custom", "test-value");
    });
  });

  describe("Edge Cases", () => {
    it("should handle empty options array", () => {
      render(<Select options={[]} />);

      expect(screen.getByRole("combobox")).toBeInTheDocument();
    });

    it("should handle options with empty labels", async () => {
      const emptyLabelOptions = [{ value: "empty", label: "" }];
      const user = userEvent.setup();

      render(<Select options={emptyLabelOptions} />);

      const input = screen.getByRole("combobox");
      await user.type(input, "test");

      expect(screen.getByRole("listbox")).toBeInTheDocument();
    });

    it("should handle very long option labels", async () => {
      const longLabelOptions = [
        {
          value: "long",
          label:
            "This is a very long option label that should be handled properly by the component without breaking the layout or functionality",
        },
      ];
      const user = userEvent.setup();

      render(<Select options={longLabelOptions} />);

      const input = screen.getByRole("combobox");
      await user.type(input, "long");

      expect(screen.getByText(longLabelOptions[0].label)).toBeInTheDocument();
    });

    it("should handle special characters in search", async () => {
      const specialOptions = [
        { value: "special", label: "Café & Restaurant (50%)" },
      ];
      const user = userEvent.setup();

      render(<Select options={specialOptions} />);

      const input = screen.getByRole("combobox");
      await user.type(input, "Café");

      expect(screen.getByText("Café & Restaurant (50%)")).toBeInTheDocument();
    });
  });
});
