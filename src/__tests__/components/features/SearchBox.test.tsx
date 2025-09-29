/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SearchBox } from "@/components/features/SearchBox";

// Mock UI components
jest.mock("@/components/ui", () => ({
  Input: ({
    hasIcon,
    labelIcon,
    label,
    placeholder,
    className,
    value,
    onChange,
    isLoading,
    ...props
  }) => (
    <div className={`input-container ${className}`}>
      <label data-testid="input-label">{label}</label>
      {hasIcon && labelIcon && (
        <div data-testid="input-icon" data-icon-type="Building2" />
      )}
      <input
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        data-loading={isLoading}
        data-testid="search-input"
        {...props}
      />
    </div>
  ),
  Card: ({ children, className }) => (
    <div className={`card ${className}`} data-testid="search-card">
      {children}
    </div>
  ),
  CardContent: ({ children }) => (
    <div className="card-content" data-testid="card-content">
      {children}
    </div>
  ),
}));

// Mock Lucide React icons
jest.mock("lucide-react", () => ({
  Building2: (props) => (
    <svg data-testid="building-icon" {...props}>
      <rect width="24" height="24" />
    </svg>
  ),
}));

describe("SearchBox Component", () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    mockOnChange.mockClear();
  });

  describe("Basic Rendering", () => {
    it("should render with default props", () => {
      render(<SearchBox value="" onChange={mockOnChange} />);

      expect(screen.getByTestId("search-card")).toBeInTheDocument();
      expect(screen.getByTestId("card-content")).toBeInTheDocument();
      expect(screen.getByTestId("search-input")).toBeInTheDocument();
      expect(screen.getByTestId("input-label")).toHaveTextContent(
        "Search Company"
      );
    });

    it("should render input with default placeholder", () => {
      render(<SearchBox value="" onChange={mockOnChange} />);

      const input = screen.getByTestId("search-input");
      expect(input).toHaveAttribute(
        "placeholder",
        "Start typing name, company, phone or email for search"
      );
    });

    it("should render Building2 icon", () => {
      render(<SearchBox value="" onChange={mockOnChange} />);

      const iconContainer = screen.getByTestId("input-icon");
      expect(iconContainer).toBeInTheDocument();
      expect(iconContainer).toHaveAttribute("data-icon-type", "Building2");
    });

    it("should have correct card structure", () => {
      render(<SearchBox value="" onChange={mockOnChange} />);

      const card = screen.getByTestId("search-card");
      const cardContent = screen.getByTestId("card-content");
      const inputContainer = screen
        .getByTestId("search-input")
        .closest(".input-container");

      expect(card).toContainElement(cardContent);
      expect(cardContent).toContainElement(inputContainer);
    });

    it("should render input with hasIcon prop", () => {
      render(<SearchBox value="" onChange={mockOnChange} />);

      const input = screen.getByTestId("search-input");
      expect(input.closest(".input-container")).toBeInTheDocument();
      expect(screen.getByTestId("input-icon")).toBeInTheDocument();
    });
  });

  describe("Value and Change Handling", () => {
    it("should display the provided value", () => {
      const testValue = "test search query";
      render(<SearchBox value={testValue} onChange={mockOnChange} />);

      const input = screen.getByTestId("search-input");
      expect(input).toHaveValue(testValue);
    });

    it("should call onChange when input value changes", () => {
      render(<SearchBox value="" onChange={mockOnChange} />);

      const input = screen.getByTestId("search-input");
      fireEvent.change(input, { target: { value: "test" } });

      expect(mockOnChange).toHaveBeenCalledWith("test");
    });

    it("should call onChange with correct value on single character input", async () => {
      const user = userEvent.setup();
      render(<SearchBox value="" onChange={mockOnChange} />);

      const input = screen.getByTestId("search-input");
      await user.type(input, "a");

      expect(mockOnChange).toHaveBeenCalledWith("a");
    });

    it("should handle clearing the input", async () => {
      const user = userEvent.setup();
      render(<SearchBox value="existing text" onChange={mockOnChange} />);

      const input = screen.getByTestId("search-input");
      await user.clear(input);

      expect(mockOnChange).toHaveBeenCalledWith("");
    });

    it("should handle onChange event object correctly", () => {
      render(<SearchBox value="" onChange={mockOnChange} />);

      const input = screen.getByTestId("search-input");
      fireEvent.change(input, { target: { value: "direct change" } });

      expect(mockOnChange).toHaveBeenCalledWith("direct change");
    });
  });

  describe("Loading State", () => {
    it("should show loading state when isSearching is true", () => {
      render(<SearchBox value="" onChange={mockOnChange} isSearching={true} />);

      const input = screen.getByTestId("search-input");
      expect(input).toHaveAttribute("data-loading", "true");
    });

    it("should not show loading state when isSearching is false", () => {
      render(
        <SearchBox value="" onChange={mockOnChange} isSearching={false} />
      );

      const input = screen.getByTestId("search-input");
      expect(input).toHaveAttribute("data-loading", "false");
    });

    it("should not show loading state by default", () => {
      render(<SearchBox value="" onChange={mockOnChange} />);

      const input = screen.getByTestId("search-input");
      expect(input).toHaveAttribute("data-loading", "false");
    });

    it("should maintain input functionality while loading", async () => {
      const user = userEvent.setup();
      render(<SearchBox value="" onChange={mockOnChange} isSearching={true} />);

      const input = screen.getByTestId("search-input");
      await user.type(input, "loading test");

      expect(mockOnChange).toHaveBeenCalled();
      expect(input).toHaveAttribute("data-loading", "true");
    });
  });

  describe("Custom Props", () => {
    it("should render custom placeholder", () => {
      const customPlaceholder = "Custom search placeholder";
      render(
        <SearchBox
          value=""
          onChange={mockOnChange}
          placeholder={customPlaceholder}
        />
      );

      const input = screen.getByTestId("search-input");
      expect(input).toHaveAttribute("placeholder", customPlaceholder);
    });

    it("should apply custom className to card", () => {
      const customClass = "bg-red-500 border-2";
      render(
        <SearchBox value="" onChange={mockOnChange} className={customClass} />
      );

      const card = screen.getByTestId("search-card");
      expect(card).toHaveClass("card", "bg-red-500", "border-2");
    });

    it("should handle empty className", () => {
      render(<SearchBox value="" onChange={mockOnChange} className="" />);

      const card = screen.getByTestId("search-card");
      expect(card).toHaveClass("card");
    });

    it("should handle undefined className", () => {
      render(
        <SearchBox value="" onChange={mockOnChange} className={undefined} />
      );

      const card = screen.getByTestId("search-card");
      expect(card).toHaveClass("card");
    });
  });

  describe("Input Component Integration", () => {
    it("should pass correct props to Input component", () => {
      render(
        <SearchBox value="test" onChange={mockOnChange} isSearching={true} />
      );

      const inputContainer = screen
        .getByTestId("search-input")
        .closest(".input-container");
      const input = screen.getByTestId("search-input");
      const label = screen.getByTestId("input-label");
      const icon = screen.getByTestId("input-icon");

      expect(inputContainer).toHaveClass("w-full");
      expect(input).toHaveValue("test");
      expect(input).toHaveAttribute("data-loading", "true");
      expect(label).toHaveTextContent("Search Company");
      expect(icon).toBeInTheDocument();
    });

    it("should have w-full className on input", () => {
      render(<SearchBox value="" onChange={mockOnChange} />);

      const inputContainer = screen
        .getByTestId("search-input")
        .closest(".input-container");
      expect(inputContainer).toHaveClass("w-full");
    });

    it("should have hasIcon set to true", () => {
      render(<SearchBox value="" onChange={mockOnChange} />);

      const icon = screen.getByTestId("input-icon");
      expect(icon).toBeInTheDocument();
    });

    it("should pass Building2 as labelIcon", () => {
      render(<SearchBox value="" onChange={mockOnChange} />);

      const icon = screen.getByTestId("input-icon");
      expect(icon).toHaveAttribute("data-icon-type", "Building2");
    });
  });

  describe("User Interactions", () => {
    it("should handle focus and blur events", async () => {
      const user = userEvent.setup();
      render(<SearchBox value="" onChange={mockOnChange} />);

      const input = screen.getByTestId("search-input");

      await user.click(input);
      expect(input).toHaveFocus();

      await user.tab(); // Move focus away
      expect(input).not.toHaveFocus();
    });

    it("should handle keyboard input", async () => {
      const user = userEvent.setup();
      render(<SearchBox value="" onChange={mockOnChange} />);

      const input = screen.getByTestId("search-input");
      await user.click(input);
      await user.keyboard("hello world");

      expect(mockOnChange).toHaveBeenCalledTimes(11); // 'hello world' = 11 characters
    });

    it("should handle backspace and delete", async () => {
      const user = userEvent.setup();
      render(<SearchBox value="test" onChange={mockOnChange} />);

      const input = screen.getByTestId("search-input");
      await user.click(input);
      await user.keyboard("{Backspace}");

      expect(mockOnChange).toHaveBeenCalled();
    });

    it("should handle paste operations", async () => {
      const user = userEvent.setup();
      render(<SearchBox value="" onChange={mockOnChange} />);

      const input = screen.getByTestId("search-input");
      await user.click(input);
      await user.paste("pasted text");

      expect(mockOnChange).toHaveBeenCalledWith("pasted text");
    });
  });

  describe("Accessibility", () => {
    it("should have proper label association", () => {
      render(<SearchBox value="" onChange={mockOnChange} />);

      const label = screen.getByTestId("input-label");
      expect(label).toHaveTextContent("Search Company");
    });

    it("should have meaningful placeholder text", () => {
      render(<SearchBox value="" onChange={mockOnChange} />);

      const input = screen.getByTestId("search-input");
      expect(input).toHaveAttribute(
        "placeholder",
        "Start typing name, company, phone or email for search"
      );
    });

    it("should be keyboard accessible", async () => {
      const user = userEvent.setup();
      render(<SearchBox value="" onChange={mockOnChange} />);

      const input = screen.getByTestId("search-input");

      // Should be able to tab to the input
      await user.tab();
      expect(input).toHaveFocus();
    });

    it("should support screen readers with proper labels", () => {
      render(<SearchBox value="" onChange={mockOnChange} />);

      const label = screen.getByTestId("input-label");
      const input = screen.getByTestId("search-input");

      expect(label).toBeInTheDocument();
      expect(input).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("should handle undefined value gracefully", () => {
      render(<SearchBox value={undefined} onChange={mockOnChange} />);

      const input = screen.getByTestId("search-input");
      expect(input).toBeInTheDocument();
      // Component should not crash
    });

    it("should handle null value gracefully", () => {
      render(<SearchBox value={null} onChange={mockOnChange} />);

      const input = screen.getByTestId("search-input");
      expect(input).toBeInTheDocument();
      // Component should not crash
    });

    it("should handle very long input values", () => {
      const longValue = "a".repeat(1000); // Test with long string

      render(<SearchBox value="" onChange={mockOnChange} />);

      const input = screen.getByTestId("search-input");
      fireEvent.change(input, { target: { value: longValue } });

      expect(mockOnChange).toHaveBeenCalledWith(longValue);
    });

    it("should handle special characters in input", () => {
      render(<SearchBox value="" onChange={mockOnChange} />);

      const input = screen.getByTestId("search-input");
      const specialChars = "!@#$%^&*()_+-=";

      // Use fireEvent for special characters to avoid userEvent parsing issues
      fireEvent.change(input, { target: { value: specialChars } });

      expect(mockOnChange).toHaveBeenCalledWith(specialChars);
    });

    it("should handle unicode characters", () => {
      render(<SearchBox value="" onChange={mockOnChange} />);

      const input = screen.getByTestId("search-input");
      const unicodeText = "测试文本 🎉 émojis";

      // Use fireEvent for unicode to avoid complexity
      fireEvent.change(input, { target: { value: unicodeText } });

      expect(mockOnChange).toHaveBeenCalledWith(unicodeText);
    });

    it("should handle empty string placeholder", () => {
      render(<SearchBox value="" onChange={mockOnChange} placeholder="" />);

      const input = screen.getByTestId("search-input");
      expect(input).toHaveAttribute("placeholder", "");
    });

    it("should handle missing onChange prop gracefully", () => {
      // This tests defensive programming
      expect(() => {
        render(<SearchBox value="" onChange={undefined} />);
      }).not.toThrow();
    });
  });

  describe("Performance and State Management", () => {
    it("should not re-render unnecessarily with same props", () => {
      const { rerender } = render(
        <SearchBox value="test" onChange={mockOnChange} />
      );

      const input = screen.getByTestId("search-input");
      expect(input).toHaveValue("test");

      // Re-render with same props
      rerender(<SearchBox value="test" onChange={mockOnChange} />);

      expect(input).toHaveValue("test");
      expect(screen.getByTestId("search-input")).toBe(input); // Same element
    });

    it("should handle rapid state changes", async () => {
      const user = userEvent.setup();
      render(<SearchBox value="" onChange={mockOnChange} />);

      const input = screen.getByTestId("search-input");

      // Multiple rapid changes
      await user.type(input, "a");
      await user.type(input, "b");
      await user.type(input, "c");

      expect(mockOnChange).toHaveBeenCalled();
      expect(mockOnChange.mock.calls.length).toBeGreaterThan(0);
    });

    it("should maintain focus during loading state changes", () => {
      const { rerender } = render(
        <SearchBox value="test" onChange={mockOnChange} isSearching={false} />
      );

      const input = screen.getByTestId("search-input");
      input.focus();
      expect(input).toHaveFocus();

      // Change loading state
      rerender(
        <SearchBox value="test" onChange={mockOnChange} isSearching={true} />
      );

      expect(input).toHaveFocus(); // Should maintain focus
      expect(input).toHaveAttribute("data-loading", "true");
    });
  });

  describe("Integration Testing", () => {
    it("should work with all props together", () => {
      const allProps = {
        value: "initial value",
        onChange: mockOnChange,
        isSearching: true,
        placeholder: "Custom placeholder text",
        className: "custom-search-class border-4",
      };

      render(<SearchBox {...allProps} />);

      // Verify all props are applied
      const card = screen.getByTestId("search-card");
      const input = screen.getByTestId("search-input");
      const label = screen.getByTestId("input-label");
      const icon = screen.getByTestId("input-icon");

      expect(card).toHaveClass("card", "custom-search-class", "border-4");
      expect(input).toHaveValue("initial value");
      expect(input).toHaveAttribute("placeholder", "Custom placeholder text");
      expect(input).toHaveAttribute("data-loading", "true");
      expect(label).toHaveTextContent("Search Company");
      expect(icon).toBeInTheDocument();

      // Test interaction - use fireEvent for predictable results
      fireEvent.change(input, { target: { value: "initial value updated" } });
      expect(mockOnChange).toHaveBeenCalledWith("initial value updated");
    });

    it("should maintain component structure integrity", () => {
      render(<SearchBox value="" onChange={mockOnChange} />);

      // Verify complete component structure
      const card = screen.getByTestId("search-card");
      const cardContent = screen.getByTestId("card-content");
      const inputContainer = screen
        .getByTestId("search-input")
        .closest(".input-container");
      const input = screen.getByTestId("search-input");
      const label = screen.getByTestId("input-label");
      const icon = screen.getByTestId("input-icon");

      expect(card).toContainElement(cardContent);
      expect(cardContent).toContainElement(inputContainer);
      expect(inputContainer).toContainElement(input);
      expect(inputContainer).toContainElement(label);
      expect(inputContainer).toContainElement(icon);
    });

    it("should handle complex search scenarios", () => {
      const { rerender } = render(
        <SearchBox value="" onChange={mockOnChange} isSearching={false} />
      );

      const input = screen.getByTestId("search-input");

      // Start typing
      fireEvent.change(input, { target: { value: "company name" } });
      expect(mockOnChange).toHaveBeenLastCalledWith("company name");

      // Simulate search starting
      rerender(
        <SearchBox
          value="company name"
          onChange={mockOnChange}
          isSearching={true}
        />
      );
      expect(input).toHaveAttribute("data-loading", "true");

      // Continue typing while searching
      fireEvent.change(input, { target: { value: "company name inc" } });
      expect(mockOnChange).toHaveBeenLastCalledWith("company name inc");

      // Search completes
      rerender(
        <SearchBox
          value="company name inc"
          onChange={mockOnChange}
          isSearching={false}
        />
      );
      expect(input).toHaveAttribute("data-loading", "false");
    });
  });
});
