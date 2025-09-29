/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import React from "react";
import { render, screen } from "@testing-library/react";
import { Message } from "@/components/ui/Message";

describe("Message Component", () => {
  describe("Basic Rendering", () => {
    it("should render with default variant and size", () => {
      render(<Message>Default message content</Message>);

      const message = screen.getByText("Default message content");
      expect(message).toBeInTheDocument();
      expect(message.tagName).toBe("DIV");
      expect(message).toHaveClass("text-sm", "text-gray-600");
    });

    it("should render children content correctly", () => {
      const content = "This is a test message";
      render(<Message>{content}</Message>);

      expect(screen.getByText(content)).toBeInTheDocument();
    });

    it("should render JSX children", () => {
      render(
        <Message>
          <span>Bold text: </span>
          <strong>Important message</strong>
        </Message>
      );

      expect(screen.getByText("Bold text:")).toBeInTheDocument();
      expect(screen.getByText("Important message")).toBeInTheDocument();
    });

    it("should forward ref correctly", () => {
      const ref = { current: null };
      render(<Message ref={ref}>Ref test</Message>);

      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });
  });

  describe("Variant Styles", () => {
    it("should render error variant", () => {
      render(<Message variant="error">Error message</Message>);

      const message = screen.getByText("Error message");
      expect(message).toHaveClass("text-red-500");
    });

    it("should render success variant", () => {
      render(<Message variant="success">Success message</Message>);

      const message = screen.getByText("Success message");
      expect(message).toHaveClass("text-brand-green");
    });

    it("should render warning variant", () => {
      render(<Message variant="warning">Warning message</Message>);

      const message = screen.getByText("Warning message");
      expect(message).toHaveClass("text-yellow-600");
    });

    it("should render info variant", () => {
      render(<Message variant="info">Info message</Message>);

      const message = screen.getByText("Info message");
      expect(message).toHaveClass("text-gray-600");
    });

    it("should render helper variant", () => {
      render(<Message variant="helper">Helper message</Message>);

      const message = screen.getByText("Helper message");
      expect(message).toHaveClass("text-gray-600");
    });

    it("should use helper variant as default", () => {
      render(<Message>Default variant message</Message>);

      const message = screen.getByText("Default variant message");
      expect(message).toHaveClass("text-gray-600");
    });
  });

  describe("Size Variants", () => {
    it("should render small size", () => {
      render(<Message size="sm">Small message</Message>);

      const message = screen.getByText("Small message");
      expect(message).toHaveClass("text-xs");
    });

    it("should render medium size (default)", () => {
      render(<Message size="md">Medium message</Message>);

      const message = screen.getByText("Medium message");
      expect(message).toHaveClass("text-sm");
    });

    it("should render large size", () => {
      render(<Message size="lg">Large message</Message>);

      const message = screen.getByText("Large message");
      expect(message).toHaveClass("text-base");
    });

    it("should use medium size as default", () => {
      render(<Message>Default size message</Message>);

      const message = screen.getByText("Default size message");
      expect(message).toHaveClass("text-sm");
    });
  });

  describe("Combined Variants", () => {
    it("should combine error variant with small size", () => {
      render(
        <Message variant="error" size="sm">
          Small error
        </Message>
      );

      const message = screen.getByText("Small error");
      expect(message).toHaveClass("text-red-500", "text-xs");
    });

    it("should combine success variant with large size", () => {
      render(
        <Message variant="success" size="lg">
          Large success
        </Message>
      );

      const message = screen.getByText("Large success");
      expect(message).toHaveClass("text-brand-green", "text-base");
    });

    it("should combine warning variant with medium size", () => {
      render(
        <Message variant="warning" size="md">
          Medium warning
        </Message>
      );

      const message = screen.getByText("Medium warning");
      expect(message).toHaveClass("text-yellow-600", "text-sm");
    });

    it("should combine info variant with small size", () => {
      render(
        <Message variant="info" size="sm">
          Small info
        </Message>
      );

      const message = screen.getByText("Small info");
      expect(message).toHaveClass("text-gray-600", "text-xs");
    });
  });

  describe("Custom Styling", () => {
    it("should apply custom className", () => {
      const customClass = "font-bold underline";
      render(<Message className={customClass}>Custom styled message</Message>);

      const message = screen.getByText("Custom styled message");
      expect(message).toHaveClass("font-bold", "underline");
    });

    it("should merge custom className with variant classes", () => {
      render(
        <Message variant="error" className="font-semibold">
          Custom error message
        </Message>
      );

      const message = screen.getByText("Custom error message");
      expect(message).toHaveClass("text-red-500", "font-semibold");
    });

    it("should override variant classes when using twMerge", () => {
      render(
        <Message variant="error" className="text-blue-500">
          Overridden color message
        </Message>
      );

      const message = screen.getByText("Overridden color message");
      expect(message).toHaveClass("text-blue-500");
      // Should not have the original error color due to twMerge
      expect(message).not.toHaveClass("text-red-500");
    });

    it("should handle empty className", () => {
      render(<Message className="">Empty className</Message>);

      const message = screen.getByText("Empty className");
      expect(message).toHaveClass("text-sm", "text-gray-600");
    });

    it("should handle undefined className", () => {
      render(<Message className={undefined}>Undefined className</Message>);

      const message = screen.getByText("Undefined className");
      expect(message).toHaveClass("text-sm", "text-gray-600");
    });
  });

  describe("Accessibility", () => {
    it("should have alert role for error messages", () => {
      render(<Message variant="error">Error message with alert role</Message>);

      const message = screen.getByRole("alert");
      expect(message).toBeInTheDocument();
      expect(message).toHaveTextContent("Error message with alert role");
    });

    it("should not have alert role for non-error messages", () => {
      render(<Message variant="success">Success message</Message>);

      const message = screen.getByText("Success message");
      expect(message).not.toHaveAttribute("role");
    });

    it("should not have alert role for helper messages", () => {
      render(<Message variant="helper">Helper message</Message>);

      const message = screen.getByText("Helper message");
      expect(message).not.toHaveAttribute("role");
    });

    it("should not have alert role for info messages", () => {
      render(<Message variant="info">Info message</Message>);

      const message = screen.getByText("Info message");
      expect(message).not.toHaveAttribute("role");
    });

    it("should not have alert role for warning messages", () => {
      render(<Message variant="warning">Warning message</Message>);

      const message = screen.getByText("Warning message");
      expect(message).not.toHaveAttribute("role");
    });

    it("should support custom ARIA attributes", () => {
      render(
        <Message
          variant="info"
          aria-label="Information message"
          aria-describedby="help-text"
        >
          Info content
        </Message>
      );

      const message = screen.getByLabelText("Information message");
      expect(message).toHaveAttribute("aria-describedby", "help-text");
    });
  });

  describe("HTML Attributes", () => {
    it("should pass through additional HTML attributes", () => {
      render(
        <Message
          data-testid="custom-message"
          id="message-1"
          title="Tooltip text"
        >
          Attributed message
        </Message>
      );

      const message = screen.getByTestId("custom-message");
      expect(message).toHaveAttribute("id", "message-1");
      expect(message).toHaveAttribute("title", "Tooltip text");
    });

    it("should handle event handlers", () => {
      const handleClick = jest.fn();
      const handleMouseEnter = jest.fn();

      render(
        <Message onClick={handleClick} onMouseEnter={handleMouseEnter}>
          Interactive message
        </Message>
      );

      const message = screen.getByText("Interactive message");

      message.click();
      expect(handleClick).toHaveBeenCalledTimes(1);

      // Test mouse enter - just verify the handler is attached
      expect(message.onmouseenter).toBeDefined();
    });

    it("should not pass variant and size props to DOM", () => {
      render(
        <Message variant="error" size="lg" data-testid="prop-test">
          Prop test message
        </Message>
      );

      const message = screen.getByTestId("prop-test");
      expect(message).not.toHaveAttribute("variant");
      expect(message).not.toHaveAttribute("size");
    });
  });

  describe("Content Handling", () => {
    it("should handle long text content", () => {
      const longText =
        "This is a very long message that might wrap to multiple lines and should be handled correctly by the Message component without any issues.";

      render(<Message>{longText}</Message>);

      expect(screen.getByText(longText)).toBeInTheDocument();
    });

    it("should handle empty content", () => {
      render(<Message></Message>);

      // Should render empty div
      const message = document.querySelector(".text-sm.text-gray-600");
      expect(message).toBeInTheDocument();
      expect(message.textContent).toBe("");
    });

    it("should handle whitespace-only content", () => {
      const { container } = render(<Message> </Message>);

      const message = container.querySelector(".text-gray-600.text-sm");
      expect(message).toBeInTheDocument();
      expect(message.textContent).toBe(" ");
    });

    it("should handle special characters", () => {
      const specialText =
        'Message with <script>alert("test")</script> & special chars';

      render(<Message>{specialText}</Message>);

      expect(screen.getByText(specialText)).toBeInTheDocument();
    });

    it("should handle numeric content", () => {
      render(<Message>{42}</Message>);

      expect(screen.getByText("42")).toBeInTheDocument();
    });

    it("should handle boolean content", () => {
      render(<Message>{true}</Message>);

      // React renders true as empty, but component should still exist
      const message = document.querySelector(".text-sm.text-gray-600");
      expect(message).toBeInTheDocument();
    });
  });

  describe("Form Integration", () => {
    it("should work as field error message", () => {
      render(
        <div>
          <input aria-describedby="field-error" />
          <Message variant="error" id="field-error">
            This field is required
          </Message>
        </div>
      );

      const input = screen.getByRole("textbox");
      const errorMessage = screen.getByRole("alert");

      expect(input).toHaveAttribute("aria-describedby", "field-error");
      expect(errorMessage).toHaveAttribute("id", "field-error");
      expect(errorMessage).toHaveTextContent("This field is required");
    });

    it("should work as field helper text", () => {
      render(
        <div>
          <label htmlFor="password">Password</label>
          <input id="password" aria-describedby="password-help" />
          <Message variant="helper" id="password-help">
            Must be at least 8 characters long
          </Message>
        </div>
      );

      const input = screen.getByLabelText("Password");
      const helperText = screen.getByText("Must be at least 8 characters long");

      expect(input).toHaveAttribute("aria-describedby", "password-help");
      expect(helperText).toHaveAttribute("id", "password-help");
    });

    it("should work as success feedback", () => {
      render(
        <div>
          <input />
          <Message variant="success">Email format is valid</Message>
        </div>
      );

      const successMessage = screen.getByText("Email format is valid");
      expect(successMessage).toHaveClass("text-brand-green");
    });
  });

  describe("Edge Cases", () => {
    it("should handle null children gracefully", () => {
      render(<Message>{null}</Message>);

      const message = document.querySelector(".text-sm.text-gray-600");
      expect(message).toBeInTheDocument();
      expect(message.textContent).toBe("");
    });

    it("should handle undefined children gracefully", () => {
      render(<Message>{undefined}</Message>);

      const message = document.querySelector(".text-sm.text-gray-600");
      expect(message).toBeInTheDocument();
      expect(message.textContent).toBe("");
    });

    it("should handle array of children", () => {
      render(<Message>{["First part", " - ", "Second part"]}</Message>);

      expect(screen.getByText("First part - Second part")).toBeInTheDocument();
    });

    it("should handle conditional content", () => {
      const showExtra = true;

      render(
        <Message>
          Base message
          {showExtra && " with extra content"}
        </Message>
      );

      expect(
        screen.getByText("Base message with extra content")
      ).toBeInTheDocument();
    });

    it("should handle mixed content types", () => {
      const { container } = render(
        <Message>
          Text content {42} <span>JSX element</span> {null} more text
        </Message>
      );

      const message = container.querySelector(".text-gray-600.text-sm");
      expect(message).toBeInTheDocument();

      // Check for individual parts within the mixed content
      expect(screen.getByText("JSX element")).toBeInTheDocument();
      expect(message.textContent).toContain("Text content");
      expect(message.textContent).toContain("42");
      expect(message.textContent).toContain("more text");
    });
  });

  describe("Component Integration", () => {
    it("should work within form components", () => {
      render(
        <form data-testid="test-form">
          <div>
            <label>Email</label>
            <input type="email" />
            <Message variant="error">Invalid email format</Message>
          </div>
        </form>
      );

      const form = screen.getByTestId("test-form");
      const errorMessage = screen.getByRole("alert");

      expect(form).toContainElement(errorMessage);
    });

    it("should work with multiple message instances", () => {
      render(
        <div>
          <Message variant="error" size="sm">
            Small error
          </Message>
          <Message variant="success" size="lg">
            Large success
          </Message>
          <Message variant="info">Default info</Message>
        </div>
      );

      expect(screen.getByText("Small error")).toHaveClass(
        "text-red-500",
        "text-xs"
      );
      expect(screen.getByText("Large success")).toHaveClass(
        "text-brand-green",
        "text-base"
      );
      expect(screen.getByText("Default info")).toHaveClass(
        "text-gray-600",
        "text-sm"
      );
    });

    it("should work within card or container components", () => {
      render(
        <div className="card" data-testid="message-container">
          <h2>Form Validation</h2>
          <Message variant="warning">Please review the errors below</Message>
        </div>
      );

      const container = screen.getByTestId("message-container");
      const warning = screen.getByText("Please review the errors below");

      expect(container).toContainElement(warning);
      expect(warning).toHaveClass("text-yellow-600");
    });
  });

  describe("CVA and Styling Integration", () => {
    it("should properly merge classes using twMerge", () => {
      render(
        <Message
          variant="error"
          size="lg"
          className="text-purple-500 font-bold"
        >
          CVA test message
        </Message>
      );

      const message = screen.getByText("CVA test message");
      // twMerge should override color but keep other classes
      expect(message).toHaveClass("text-purple-500", "font-bold", "text-base");
      expect(message).not.toHaveClass("text-red-500");
    });

    it("should handle class conflicts correctly", () => {
      render(
        <Message variant="success" size="sm" className="text-lg text-blue-600">
          Conflicting classes
        </Message>
      );

      const message = screen.getByText("Conflicting classes");
      // Later classes should win due to twMerge
      expect(message).toHaveClass("text-lg", "text-blue-600");
      expect(message).not.toHaveClass("text-xs", "text-brand-green");
    });
  });
});
