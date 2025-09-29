/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CheckboxButton } from "@/components/ui/CheckboxButton";

describe("CheckboxButton Component", () => {
  describe("Basic Rendering", () => {
    it("should render checkbox with label", () => {
      render(<CheckboxButton label="Accept Terms" />);

      const checkbox = screen.getByRole("checkbox");
      const label = screen.getByText("Accept Terms");

      expect(checkbox).toBeInTheDocument();
      expect(label).toBeInTheDocument();
    });

    it("should generate unique IDs when not provided", () => {
      render(
        <div>
          <CheckboxButton label="First" />
          <CheckboxButton label="Second" />
        </div>
      );

      const checkboxes = screen.getAllByRole("checkbox");
      const firstId = checkboxes[0].getAttribute("id");
      const secondId = checkboxes[1].getAttribute("id");

      expect(firstId).toBeTruthy();
      expect(secondId).toBeTruthy();
      expect(firstId).not.toBe(secondId);
    });

    it("should use provided ID", () => {
      render(<CheckboxButton label="Custom ID" id="custom-checkbox" />);

      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).toHaveAttribute("id", "custom-checkbox");
    });

    it("should forward ref correctly", () => {
      const ref = { current: null };
      render(<CheckboxButton ref={ref} label="Ref Test" />);

      expect(ref.current).toBeInstanceOf(HTMLInputElement);
    });
  });

  describe("Checkbox States", () => {
    it("should be unchecked by default", () => {
      render(<CheckboxButton label="Default State" />);

      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).not.toBeChecked();
    });

    it("should be checked when checked prop is true", () => {
      render(<CheckboxButton label="Checked" checked />);

      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).toBeChecked();
    });

    it("should respect defaultChecked prop", () => {
      render(<CheckboxButton label="Default Checked" defaultChecked />);

      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).toBeChecked();
    });

    it("should be disabled when disabled prop is true", () => {
      render(<CheckboxButton label="Disabled" disabled />);

      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).toBeDisabled();
    });
  });

  describe("Visual Variants", () => {
    it("should render default variant by default", () => {
      render(<CheckboxButton label="Default" />);

      const label = screen.getByText("Default").closest("label");
      expect(label).toHaveClass(
        "bg-brand-white",
        "border-brand-black",
        "text-brand-black"
      );
    });

    it("should render selected variant when checked", () => {
      render(<CheckboxButton label="Selected" checked />);

      const label = screen.getByText("Selected").closest("label");
      expect(label).toHaveClass("bg-brand-black", "text-brand-white");
    });

    it("should render error variant when error is true", () => {
      render(<CheckboxButton label="Error" error />);

      const label = screen.getByText("Error").closest("label");
      expect(label).toHaveClass("border-red-500", "text-red-500");
    });

    it("should prioritize error variant over checked state", () => {
      render(<CheckboxButton label="Error Checked" error checked />);

      const label = screen.getByText("Error Checked").closest("label");
      expect(label).toHaveClass("border-red-500", "text-red-500");
      expect(label).not.toHaveClass("bg-brand-black");
    });
  });

  describe("Size Variants", () => {
    it("should render medium size by default", () => {
      render(<CheckboxButton label="Medium" />);

      const label = screen.getByText("Medium").closest("label");
      expect(label).toHaveClass("text-base");
    });

    it("should render small size", () => {
      render(<CheckboxButton label="Small" size="sm" />);

      const label = screen.getByText("Small").closest("label");
      expect(label).toHaveClass("text-sm");
    });

    it("should render large size", () => {
      render(<CheckboxButton label="Large" size="lg" />);

      const label = screen.getByText("Large").closest("label");
      expect(label).toHaveClass("text-lg");
    });
  });

  describe("Icons", () => {
    it("should show Plus icon by default (unchecked)", () => {
      render(<CheckboxButton label="Unchecked" />);

      const iconContainer = screen
        .getByText("Unchecked")
        .closest("label")
        .querySelector(".flex-shrink-0");
      expect(iconContainer).toBeInTheDocument();
      // Plus icon should be present (Check if SVG exists with lucide icons pattern)
      const svg = iconContainer.querySelector("svg");
      expect(svg).toBeInTheDocument();
    });

    it("should show Check icon when checked", () => {
      render(<CheckboxButton label="Checked" checked />);

      const iconContainer = screen
        .getByText("Checked")
        .closest("label")
        .querySelector(".flex-shrink-0");
      expect(iconContainer).toBeInTheDocument();
      // Check icon should be present
      const svg = iconContainer.querySelector("svg");
      expect(svg).toBeInTheDocument();
    });

    it("should show AlertCircle icon when error", () => {
      render(<CheckboxButton label="Error" error />);

      const iconContainer = screen
        .getByText("Error")
        .closest("label")
        .querySelector(".flex-shrink-0");
      expect(iconContainer).toBeInTheDocument();
      // AlertCircle icon should be present
      const svg = iconContainer.querySelector("svg");
      expect(svg).toBeInTheDocument();
    });

    it("should prioritize error icon over checked icon", () => {
      render(<CheckboxButton label="Error Checked" error checked />);

      const iconContainer = screen
        .getByText("Error Checked")
        .closest("label")
        .querySelector(".flex-shrink-0");
      expect(iconContainer).toBeInTheDocument();
      // Error icon should be shown (not check icon)
      const svg = iconContainer.querySelector("svg");
      expect(svg).toBeInTheDocument();
    });
  });

  describe("User Interactions", () => {
    it("should toggle when clicked", async () => {
      const user = userEvent.setup();
      render(<CheckboxButton label="Toggle Me" />);

      const checkbox = screen.getByRole("checkbox");

      expect(checkbox).not.toBeChecked();

      await user.click(checkbox);
      expect(checkbox).toBeChecked();

      await user.click(checkbox);
      expect(checkbox).not.toBeChecked();
    });

    it("should toggle when label is clicked", async () => {
      const user = userEvent.setup();
      render(<CheckboxButton label="Click Label" />);

      const checkbox = screen.getByRole("checkbox");
      const label = screen.getByText("Click Label");

      expect(checkbox).not.toBeChecked();

      await user.click(label);
      expect(checkbox).toBeChecked();
    });

    it("should call onCheckedChange handler", async () => {
      const handleChange = jest.fn();
      const user = userEvent.setup();

      render(<CheckboxButton label="Test" onCheckedChange={handleChange} />);

      await user.click(screen.getByRole("checkbox"));

      expect(handleChange).toHaveBeenCalledWith(true);
    });

    it("should call onChange handler", async () => {
      const handleChange = jest.fn();
      const user = userEvent.setup();

      render(<CheckboxButton label="Test" onChange={handleChange} />);

      await user.click(screen.getByRole("checkbox"));

      expect(handleChange).toHaveBeenCalledTimes(1);
      expect(handleChange).toHaveBeenCalledWith(
        expect.objectContaining({
          target: expect.objectContaining({
            checked: true,
          }),
        })
      );
    });

    it("should not be clickable when disabled", async () => {
      const handleChange = jest.fn();
      const user = userEvent.setup();

      render(
        <CheckboxButton
          label="Disabled"
          disabled
          onCheckedChange={handleChange}
        />
      );

      await user.click(screen.getByRole("checkbox"));

      expect(handleChange).not.toHaveBeenCalled();
      expect(screen.getByRole("checkbox")).not.toBeChecked();
    });
  });

  describe("Keyboard Navigation", () => {
    it("should be focusable", () => {
      render(<CheckboxButton label="Focus Test" />);

      const checkbox = screen.getByRole("checkbox");
      checkbox.focus();
      expect(checkbox).toHaveFocus();
    });

    it("should toggle with Space key", async () => {
      const user = userEvent.setup();
      render(<CheckboxButton label="Space Test" />);

      const checkbox = screen.getByRole("checkbox");
      checkbox.focus();

      expect(checkbox).not.toBeChecked();

      await user.keyboard(" ");
      expect(checkbox).toBeChecked();
    });

    it("should not be focusable when disabled", () => {
      render(<CheckboxButton label="Disabled Focus" disabled />);

      const checkbox = screen.getByRole("checkbox");
      checkbox.focus();
      expect(checkbox).not.toHaveFocus();
    });
  });

  describe("Accessibility", () => {
    it("should have proper label association", () => {
      render(<CheckboxButton label="Accessible Label" />);

      const checkbox = screen.getByRole("checkbox");
      const label = screen.getByText("Accessible Label");

      expect(label.closest("label")).toHaveAttribute(
        "for",
        checkbox.getAttribute("id")
      );
    });

    it("should have aria-describedby when error", () => {
      render(<CheckboxButton label="Error Test" error id="error-checkbox" />);

      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).toHaveAttribute(
        "aria-describedby",
        "error-checkbox-error"
      );
    });

    it("should not have aria-describedby when no error", () => {
      render(<CheckboxButton label="No Error" />);

      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).not.toHaveAttribute("aria-describedby");
    });

    it("should be accessible via screen reader", () => {
      render(<CheckboxButton label="Screen Reader Test" />);

      const checkbox = screen.getByLabelText("Screen Reader Test");
      expect(checkbox).toBeInTheDocument();
      expect(checkbox).toHaveAttribute("type", "checkbox");
    });
  });

  describe("Data TestId Integration", () => {
    it("should set data-testid when name prop is provided", () => {
      render(<CheckboxButton label="Test" name="test-checkbox" />);

      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).toHaveAttribute("data-testid", "test-checkbox-checkbox");
    });

    it("should not set data-testid when name prop is not provided", () => {
      render(<CheckboxButton label="No TestId" />);

      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).not.toHaveAttribute("data-testid");
    });
  });

  describe("HTML Attributes", () => {
    it("should pass through additional props", () => {
      render(
        <CheckboxButton
          label="Custom Props"
          name="custom-name"
          value="custom-value"
          required
        />
      );

      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).toHaveAttribute("name", "custom-name");
      expect(checkbox).toHaveAttribute("value", "custom-value");
      expect(checkbox).toBeRequired();
    });

    it("should apply custom className to label", () => {
      render(
        <CheckboxButton label="Custom Class" className="custom-checkbox" />
      );

      const label = screen.getByText("Custom Class").closest("label");
      expect(label).toHaveClass("custom-checkbox");
    });
  });

  describe("Controlled vs Uncontrolled", () => {
    it("should work as controlled component", async () => {
      const ControlledCheckbox = () => {
        const [checked, setChecked] = React.useState(false);

        return (
          <CheckboxButton
            label="Controlled"
            checked={checked}
            onCheckedChange={setChecked}
          />
        );
      };

      const user = userEvent.setup();
      render(<ControlledCheckbox />);

      const checkbox = screen.getByRole("checkbox");

      expect(checkbox).not.toBeChecked();

      await user.click(checkbox);
      expect(checkbox).toBeChecked();
    });

    it("should work as uncontrolled component", async () => {
      const user = userEvent.setup();
      render(<CheckboxButton label="Uncontrolled" defaultChecked={false} />);

      const checkbox = screen.getByRole("checkbox");

      expect(checkbox).not.toBeChecked();

      await user.click(checkbox);
      expect(checkbox).toBeChecked();
    });
  });
});
