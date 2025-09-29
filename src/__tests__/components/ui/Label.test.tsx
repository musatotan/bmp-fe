/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import React from "react";
import { render, screen } from "@testing-library/react";
import { Mail, User, MapPin } from "lucide-react";
import { Label } from "@/components/ui/Label";

describe("Label Component", () => {
  describe("Basic Rendering", () => {
    it("should render label with text content", () => {
      const { container } = render(<Label>Email Address</Label>);

      expect(screen.getByText("Email Address")).toBeInTheDocument();
      expect(container.firstChild).toBeInTheDocument();
    });

    it("should render as label element", () => {
      render(<Label htmlFor="email">Email Address</Label>);

      const labelElement = screen.getByText("Email Address");
      expect(labelElement.tagName).toBe("LABEL");
    });

    it("should forward ref correctly", () => {
      const ref = { current: null };
      render(<Label ref={ref}>Test Label</Label>);

      expect(ref.current).toBeInstanceOf(HTMLLabelElement);
    });

    it("should render without icon by default", () => {
      const { container } = render(<Label>No Icon Label</Label>);

      expect(screen.getByText("No Icon Label")).toBeInTheDocument();
      expect(container.querySelector("svg")).not.toBeInTheDocument();
    });
  });

  describe("Icon Integration", () => {
    it("should render with icon when provided", () => {
      const { container } = render(<Label icon={Mail}>Email Address</Label>);

      expect(screen.getByText("Email Address")).toBeInTheDocument();
      expect(container.querySelector("svg")).toBeInTheDocument();
    });

    it("should render different icons correctly", () => {
      const { rerender, container } = render(<Label icon={Mail}>Email</Label>);

      let svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();

      rerender(<Label icon={User}>Name</Label>);
      svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();

      rerender(<Label icon={MapPin}>Location</Label>);
      svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
    });

    it("should style icon with brand orange color", () => {
      const { container } = render(<Label icon={Mail}>Email Address</Label>);

      const svg = container.querySelector("svg");
      expect(svg).toHaveClass("text-brand-orange");
    });

    it("should position icon before text", () => {
      const { container } = render(<Label icon={Mail}>Email Address</Label>);

      const wrapper = container.firstChild;
      const svg = wrapper.firstChild;
      const label = wrapper.lastChild;

      expect(svg.tagName).toBe("svg");
      expect(label.tagName).toBe("LABEL");
    });

    it("should have proper gap between icon and text", () => {
      const { container } = render(<Label icon={Mail}>Email Address</Label>);

      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass("gap-2");
    });
  });

  describe("Size Variants", () => {
    it("should render medium size by default", () => {
      render(<Label>Default Size</Label>);

      const label = screen.getByText("Default Size");
      expect(label).toHaveClass("text-base");
    });

    it("should render small size", () => {
      const { container } = render(
        <Label size="sm" icon={Mail}>
          Small Label
        </Label>
      );

      const label = screen.getByText("Small Label");
      expect(label).toHaveClass("text-sm");

      // Icon should also be smaller
      const svg = container.querySelector("svg");
      expect(svg).toHaveAttribute("width", "16");
      expect(svg).toHaveAttribute("height", "16");
    });

    it("should render medium size explicitly", () => {
      const { container } = render(
        <Label size="md" icon={Mail}>
          Medium Label
        </Label>
      );

      const label = screen.getByText("Medium Label");
      expect(label).toHaveClass("text-base");

      // Icon should be medium size
      const svg = container.querySelector("svg");
      expect(svg).toHaveAttribute("width", "20");
      expect(svg).toHaveAttribute("height", "20");
    });

    it("should render large size", () => {
      const { container } = render(
        <Label size="lg" icon={Mail}>
          Large Label
        </Label>
      );

      const label = screen.getByText("Large Label");
      expect(label).toHaveClass("text-lg");

      // Icon should also be larger
      const svg = container.querySelector("svg");
      expect(svg).toHaveAttribute("width", "24");
      expect(svg).toHaveAttribute("height", "24");
    });
  });

  describe("Required Indicator", () => {
    it("should not show required indicator by default", () => {
      render(<Label>Optional Field</Label>);

      const label = screen.getByText("Optional Field");
      expect(label).not.toHaveClass("after:content-['*']");
    });

    it("should show required indicator when required is true", () => {
      render(<Label required>Required Field</Label>);

      const label = screen.getByText("Required Field");
      expect(label).toHaveClass(
        "after:content-['*']",
        "after:text-red-500",
        "after:ml-1"
      );
    });

    it("should not show required indicator when required is false", () => {
      render(<Label required={false}>Not Required Field</Label>);

      const label = screen.getByText("Not Required Field");
      expect(label).not.toHaveClass("after:content-['*']");
    });

    it("should combine required indicator with other classes", () => {
      render(
        <Label required size="lg">
          Required Large Label
        </Label>
      );

      const label = screen.getByText("Required Large Label");
      expect(label).toHaveClass("text-lg");
      expect(label).toHaveClass("after:content-['*']", "after:text-red-500");
    });
  });

  describe("HTML Attributes", () => {
    it("should pass through htmlFor attribute", () => {
      render(<Label htmlFor="email-input">Email Address</Label>);

      const label = screen.getByText("Email Address");
      expect(label).toHaveAttribute("for", "email-input");
    });

    it("should pass through id attribute", () => {
      render(<Label id="email-label">Email Address</Label>);

      const label = screen.getByText("Email Address");
      expect(label).toHaveAttribute("id", "email-label");
    });

    it("should pass through aria attributes", () => {
      render(
        <Label aria-label="Email field label" aria-describedby="email-help">
          Email Address
        </Label>
      );

      const label = screen.getByText("Email Address");
      expect(label).toHaveAttribute("aria-label", "Email field label");
      expect(label).toHaveAttribute("aria-describedby", "email-help");
    });

    it("should pass through data attributes", () => {
      render(<Label data-testid="custom-label">Test Label</Label>);

      const label = screen.getByText("Test Label");
      expect(label).toHaveAttribute("data-testid", "custom-label");
    });

    it("should pass through onClick handler", () => {
      const handleClick = jest.fn();
      render(<Label onClick={handleClick}>Clickable Label</Label>);

      const label = screen.getByText("Clickable Label");
      label.click();

      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });

  describe("Custom Styling", () => {
    it("should apply custom className", () => {
      render(<Label className="custom-label-class">Custom Styled Label</Label>);

      const label = screen.getByText("Custom Styled Label");
      expect(label).toHaveClass("custom-label-class");
    });

    it("should merge custom className with default classes", () => {
      render(<Label className="text-red-600">Custom Color Label</Label>);

      const label = screen.getByText("Custom Color Label");
      expect(label).toHaveClass("text-red-600");
      expect(label).toHaveClass("font-bold"); // Default classes that don't conflict
    });

    it("should apply custom styles to label element", () => {
      render(
        <Label icon={Mail} style={{ color: "rgb(255, 0, 0)" }}>
          Styled Label
        </Label>
      );

      const label = screen.getByText("Styled Label");
      expect(label).toHaveStyle({ color: "rgb(255, 0, 0)" });
    });
  });

  describe("Complex Content", () => {
    it("should render with complex children", () => {
      render(
        <Label>
          <span>Complex</span> <strong>Label</strong> Content
        </Label>
      );

      expect(screen.getByText("Complex")).toBeInTheDocument();
      expect(screen.getByText("Label")).toBeInTheDocument();
      expect(screen.getByText("Content")).toBeInTheDocument();
    });

    it("should handle empty content gracefully", () => {
      const { container } = render(<Label>{""}</Label>);

      const label = container.querySelector("label");
      expect(label).toBeInTheDocument();
      expect(label).toBeEmptyDOMElement();
    });

    it("should render with number as children", () => {
      render(<Label>{123}</Label>);

      expect(screen.getByText("123")).toBeInTheDocument();
    });

    it("should render with boolean and null children (React behavior)", () => {
      const { container } = render(
        <Label>
          {true}
          {false}
          {null}
          {undefined}
        </Label>
      );

      // React ignores boolean, null, and undefined children
      const label = container.querySelector("label");
      expect(label).toBeEmptyDOMElement();
    });
  });

  describe("Layout and Positioning", () => {
    it("should have flex layout with items centered", () => {
      const { container } = render(<Label icon={Mail}>Flex Layout</Label>);

      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass("flex", "items-center");
    });

    it("should maintain consistent layout without icon", () => {
      const { container } = render(<Label>No Icon Layout</Label>);

      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass("flex", "items-center");
    });

    it("should handle long text content properly", () => {
      const longText =
        "This is a very long label text that should wrap properly and maintain good layout even when it extends beyond normal length";

      render(<Label icon={Mail}>{longText}</Label>);

      expect(screen.getByText(longText)).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should be focusable when associated with form control", () => {
      render(
        <div>
          <Label htmlFor="test-input">Test Label</Label>
          <input id="test-input" type="text" />
        </div>
      );

      const input = screen.getByRole("textbox");
      const label = screen.getByText("Test Label");

      expect(label).toHaveAttribute("for", "test-input");
      expect(input).toHaveAttribute("id", "test-input");
    });

    it("should support screen readers with proper semantics", () => {
      render(<Label htmlFor="email">Email Address</Label>);

      const label = screen.getByText("Email Address");
      expect(label.tagName).toBe("LABEL");
      expect(label).toHaveAttribute("for", "email");
    });

    it("should maintain accessibility with icons", () => {
      const { container } = render(
        <Label icon={Mail} htmlFor="email">
          Email Address
        </Label>
      );

      const svg = container.querySelector("svg");
      const label = screen.getByText("Email Address");

      // Icon should not interfere with label accessibility
      expect(label).toHaveAttribute("for", "email");
      expect(svg).toBeInTheDocument();
    });

    it("should support required field indication for screen readers", () => {
      render(
        <Label required htmlFor="required-field">
          Required Field
        </Label>
      );

      const label = screen.getByText("Required Field");
      expect(label).toHaveClass("after:content-['*']");
      expect(label).toHaveAttribute("for", "required-field");
    });
  });

  describe("Edge Cases", () => {
    it("should handle undefined icon gracefully", () => {
      render(<Label icon={undefined}>Undefined Icon</Label>);

      expect(screen.getByText("Undefined Icon")).toBeInTheDocument();
    });

    it("should handle null children gracefully", () => {
      const { container } = render(<Label>{null}</Label>);

      const label = container.querySelector("label");
      expect(label).toBeEmptyDOMElement();
    });

    it("should handle multiple size and required combinations", () => {
      const { rerender } = render(
        <Label size="sm" required>
          Small Required
        </Label>
      );

      let label = screen.getByText("Small Required");
      expect(label).toHaveClass("text-sm", "after:content-['*']");

      rerender(
        <Label size="lg" required={false}>
          Large Not Required
        </Label>
      );

      label = screen.getByText("Large Not Required");
      expect(label).toHaveClass("text-lg");
      expect(label).not.toHaveClass("after:content-['*']");
    });

    it("should handle special characters in text", () => {
      const specialText = 'Label with "quotes" & symbols <>';
      render(<Label>{specialText}</Label>);

      expect(screen.getByText(specialText)).toBeInTheDocument();
    });
  });

  describe("Component Composition", () => {
    it("should work well with form elements", () => {
      render(
        <div>
          <Label htmlFor="composed-input" icon={Mail} required>
            Email Address
          </Label>
          <input id="composed-input" type="email" />
        </div>
      );

      const label = screen.getByText("Email Address");
      const input = screen.getByRole("textbox");

      expect(label).toHaveAttribute("for", "composed-input");
      expect(input).toHaveAttribute("id", "composed-input");
    });

    it("should integrate with other UI components", () => {
      const { container } = render(
        <div className="form-group">
          <Label icon={User} size="lg" required>
            User Information
          </Label>
        </div>
      );

      const formGroup = container.querySelector(".form-group");
      const label = screen.getByText("User Information");

      expect(formGroup).toContainElement(label);
      expect(label).toHaveClass("text-lg", "after:content-['*']");
    });
  });
});
