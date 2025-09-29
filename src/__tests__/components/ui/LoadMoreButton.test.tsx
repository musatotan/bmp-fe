/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoadMoreButton } from "@/components/ui/LoadMoreButton";

describe("LoadMoreButton Component", () => {
  describe("Basic Rendering", () => {
    it("should render with default text and styling", () => {
      const handleClick = jest.fn();
      const { container } = render(<LoadMoreButton onClick={handleClick} />);

      expect(screen.getByRole("button")).toBeInTheDocument();
      expect(screen.getByText("Load More...")).toBeInTheDocument();

      // Check wrapper div styling
      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass("flex", "justify-center", "pt-6");

      // Check button styling
      const button = screen.getByRole("button");
      expect(button).toHaveClass(
        "bg-brand-white",
        "text-brand-blue",
        "px-8",
        "py-3",
        "rounded-full",
        "font-medium",
        "hover:bg-gray-100",
        "disabled:opacity-50",
        "disabled:cursor-not-allowed",
        "transition-all",
        "duration-200",
        "flex",
        "items-center",
        "gap-2"
      );
    });

    it("should render custom children text", () => {
      const handleClick = jest.fn();
      const customText = "Show More Results";

      render(
        <LoadMoreButton onClick={handleClick}>{customText}</LoadMoreButton>
      );

      expect(screen.getByText(customText)).toBeInTheDocument();
      expect(screen.queryByText("Load More...")).not.toBeInTheDocument();
    });

    it("should render complex JSX children", () => {
      const handleClick = jest.fn();
      const customContent = (
        <span>
          <strong>Load</strong> More Items
        </span>
      );

      render(
        <LoadMoreButton onClick={handleClick}>{customContent}</LoadMoreButton>
      );

      expect(screen.getByText("Load")).toBeInTheDocument();
      expect(screen.getByText("More Items")).toBeInTheDocument();
    });

    it("should be enabled by default", () => {
      const handleClick = jest.fn();

      render(<LoadMoreButton onClick={handleClick} />);

      const button = screen.getByRole("button");
      expect(button).toBeEnabled();
      expect(button).not.toHaveClass("opacity-50");
    });
  });

  describe("Click Handling", () => {
    it("should call onClick when button is clicked", async () => {
      const handleClick = jest.fn();
      const user = userEvent.setup();

      render(<LoadMoreButton onClick={handleClick} />);

      const button = screen.getByRole("button");
      await user.click(button);

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("should call onClick multiple times on multiple clicks", async () => {
      const handleClick = jest.fn();
      const user = userEvent.setup();

      render(<LoadMoreButton onClick={handleClick} />);

      const button = screen.getByRole("button");
      await user.click(button);
      await user.click(button);
      await user.click(button);

      expect(handleClick).toHaveBeenCalledTimes(3);
    });

    it("should be focusable and clickable via keyboard", async () => {
      const handleClick = jest.fn();
      const user = userEvent.setup();

      render(<LoadMoreButton onClick={handleClick} />);

      const button = screen.getByRole("button");

      // Focus the button
      await user.tab();
      expect(button).toHaveFocus();

      // Click via Enter key
      await user.keyboard("{Enter}");
      expect(handleClick).toHaveBeenCalledTimes(1);

      // Click via Space key
      await user.keyboard(" ");
      expect(handleClick).toHaveBeenCalledTimes(2);
    });
  });

  describe("Loading State", () => {
    it("should show loading spinner and text when loading", () => {
      const handleClick = jest.fn();

      render(<LoadMoreButton onClick={handleClick} loading={true} />);

      expect(screen.getByText("Loading...")).toBeInTheDocument();
      expect(screen.queryByText("Load More...")).not.toBeInTheDocument();

      // Check for loading spinner
      const spinner = document.querySelector(".animate-spin");
      expect(spinner).toBeInTheDocument();
      expect(spinner).toHaveClass(
        "animate-spin",
        "rounded-full",
        "h-4",
        "w-4",
        "border-b-2",
        "border-brand-blue"
      );
    });

    it("should be disabled when loading", () => {
      const handleClick = jest.fn();

      render(<LoadMoreButton onClick={handleClick} loading={true} />);

      const button = screen.getByRole("button");
      expect(button).toBeDisabled();
    });

    it("should not call onClick when loading and clicked", async () => {
      const handleClick = jest.fn();
      const user = userEvent.setup();

      render(<LoadMoreButton onClick={handleClick} loading={true} />);

      const button = screen.getByRole("button");
      await user.click(button);

      expect(handleClick).not.toHaveBeenCalled();
    });

    it("should show custom children when not loading", () => {
      const handleClick = jest.fn();
      const customText = "Custom Load Text";

      render(
        <LoadMoreButton onClick={handleClick} loading={false}>
          {customText}
        </LoadMoreButton>
      );

      expect(screen.getByText(customText)).toBeInTheDocument();
      expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
    });

    it("should override children text with loading text when loading", () => {
      const handleClick = jest.fn();
      const customText = "Custom Load Text";

      render(
        <LoadMoreButton onClick={handleClick} loading={true}>
          {customText}
        </LoadMoreButton>
      );

      expect(screen.getByText("Loading...")).toBeInTheDocument();
      expect(screen.queryByText(customText)).not.toBeInTheDocument();
    });
  });

  describe("Disabled State", () => {
    it("should be disabled when disabled prop is true", () => {
      const handleClick = jest.fn();

      render(<LoadMoreButton onClick={handleClick} disabled={true} />);

      const button = screen.getByRole("button");
      expect(button).toBeDisabled();
    });

    it("should not call onClick when disabled and clicked", async () => {
      const handleClick = jest.fn();
      const user = userEvent.setup();

      render(<LoadMoreButton onClick={handleClick} disabled={true} />);

      const button = screen.getByRole("button");
      await user.click(button);

      expect(handleClick).not.toHaveBeenCalled();
    });

    it("should show default text when disabled but not loading", () => {
      const handleClick = jest.fn();

      render(<LoadMoreButton onClick={handleClick} disabled={true} />);

      expect(screen.getByText("Load More...")).toBeInTheDocument();
      expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
    });

    it("should be disabled when both loading and disabled are true", () => {
      const handleClick = jest.fn();

      render(
        <LoadMoreButton onClick={handleClick} loading={true} disabled={true} />
      );

      const button = screen.getByRole("button");
      expect(button).toBeDisabled();
      expect(screen.getByText("Loading...")).toBeInTheDocument();
    });

    it("should not be focusable when disabled", async () => {
      const handleClick = jest.fn();
      const user = userEvent.setup();

      render(
        <div>
          <button>Before</button>
          <LoadMoreButton onClick={handleClick} disabled={true} />
          <button>After</button>
        </div>
      );

      const beforeButton = screen.getByText("Before");
      const loadMoreButton = screen.getByText("Load More...");
      const afterButton = screen.getByText("After");

      // Focus should skip disabled button
      beforeButton.focus();
      await user.tab();
      expect(afterButton).toHaveFocus();
      expect(loadMoreButton).not.toHaveFocus();
    });
  });

  describe("Custom Styling", () => {
    it("should apply custom className to wrapper div", () => {
      const handleClick = jest.fn();
      const customClass = "bg-red-500 p-4";
      const { container } = render(
        <LoadMoreButton onClick={handleClick} className={customClass} />
      );

      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass("bg-red-500", "p-4");
    });

    it("should merge custom className with default wrapper classes", () => {
      const handleClick = jest.fn();
      const customClass = "mb-4";
      const { container } = render(
        <LoadMoreButton onClick={handleClick} className={customClass} />
      );

      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass("mb-4", "flex", "justify-center", "pt-6");
    });

    it("should handle empty className", () => {
      const handleClick = jest.fn();
      const { container } = render(
        <LoadMoreButton onClick={handleClick} className="" />
      );

      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass("flex", "justify-center", "pt-6");
    });

    it("should handle undefined className", () => {
      const handleClick = jest.fn();
      const { container } = render(
        <LoadMoreButton onClick={handleClick} className={undefined} />
      );

      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass("flex", "justify-center", "pt-6");
    });
  });

  describe("State Combinations", () => {
    it("should prioritize loading state over disabled state for text display", () => {
      const handleClick = jest.fn();

      render(
        <LoadMoreButton onClick={handleClick} loading={true} disabled={false} />
      );

      expect(screen.getByText("Loading...")).toBeInTheDocument();
      expect(screen.queryByText("Load More...")).not.toBeInTheDocument();
    });

    it("should be disabled when either loading or disabled is true", () => {
      const handleClick = jest.fn();

      // Test loading only
      const { rerender } = render(
        <LoadMoreButton onClick={handleClick} loading={true} />
      );
      expect(screen.getByRole("button")).toBeDisabled();

      // Test disabled only
      rerender(<LoadMoreButton onClick={handleClick} disabled={true} />);
      expect(screen.getByRole("button")).toBeDisabled();

      // Test both
      rerender(
        <LoadMoreButton onClick={handleClick} loading={true} disabled={true} />
      );
      expect(screen.getByRole("button")).toBeDisabled();
    });

    it("should be enabled only when both loading and disabled are false", () => {
      const handleClick = jest.fn();

      render(
        <LoadMoreButton
          onClick={handleClick}
          loading={false}
          disabled={false}
        />
      );

      expect(screen.getByRole("button")).toBeEnabled();
    });
  });

  describe("Loading Spinner", () => {
    it("should render loading spinner with correct structure", () => {
      const handleClick = jest.fn();

      render(<LoadMoreButton onClick={handleClick} loading={true} />);

      const spinner = document.querySelector(".animate-spin");
      expect(spinner).toBeInTheDocument();
      expect(spinner.tagName).toBe("DIV");
      expect(spinner).toHaveClass(
        "animate-spin",
        "rounded-full",
        "h-4",
        "w-4",
        "border-b-2",
        "border-brand-blue"
      );
    });

    it("should not render loading spinner when not loading", () => {
      const handleClick = jest.fn();

      render(<LoadMoreButton onClick={handleClick} loading={false} />);

      const spinner = document.querySelector(".animate-spin");
      expect(spinner).not.toBeInTheDocument();
    });

    it("should render spinner alongside loading text", () => {
      const handleClick = jest.fn();
      const { container } = render(
        <LoadMoreButton onClick={handleClick} loading={true} />
      );

      expect(screen.getByText("Loading...")).toBeInTheDocument();

      const button = screen.getByRole("button");
      const spinner = button.querySelector(".animate-spin");
      const text = button.textContent;

      expect(spinner).toBeInTheDocument();
      expect(text).toContain("Loading...");
    });
  });

  describe("Accessibility", () => {
    it("should be properly labeled for screen readers", () => {
      const handleClick = jest.fn();

      render(<LoadMoreButton onClick={handleClick} />);

      const button = screen.getByRole("button");
      expect(button).toHaveAccessibleName("Load More...");
    });

    it("should indicate loading state to screen readers", () => {
      const handleClick = jest.fn();

      render(<LoadMoreButton onClick={handleClick} loading={true} />);

      const button = screen.getByRole("button");
      expect(button).toHaveAccessibleName("Loading...");
    });

    it("should be keyboard navigable when enabled", async () => {
      const handleClick = jest.fn();
      const user = userEvent.setup();

      render(<LoadMoreButton onClick={handleClick} />);

      const button = screen.getByRole("button");

      await user.tab();
      expect(button).toHaveFocus();
    });

    it("should support custom accessible names", () => {
      const handleClick = jest.fn();
      const accessibleName = "Load more submissions";

      render(
        <LoadMoreButton onClick={handleClick}>{accessibleName}</LoadMoreButton>
      );

      const button = screen.getByRole("button");
      expect(button).toHaveAccessibleName(accessibleName);
    });
  });

  describe("Performance and Event Handling", () => {
    it("should handle rapid clicks without issues", async () => {
      const handleClick = jest.fn();
      const user = userEvent.setup();

      render(<LoadMoreButton onClick={handleClick} />);

      const button = screen.getByRole("button");

      // Simulate rapid clicking
      await Promise.all([
        user.click(button),
        user.click(button),
        user.click(button),
        user.click(button),
        user.click(button),
      ]);

      expect(handleClick).toHaveBeenCalledTimes(5);
    });

    it("should prevent clicks during loading state", async () => {
      const handleClick = jest.fn();
      const user = userEvent.setup();

      render(<LoadMoreButton onClick={handleClick} loading={true} />);

      const button = screen.getByRole("button");

      // Try multiple clicks on loading button
      await user.click(button);
      await user.click(button);
      await user.click(button);

      expect(handleClick).not.toHaveBeenCalled();
    });

    it("should handle onClick prop changes", () => {
      const handleClick1 = jest.fn();
      const handleClick2 = jest.fn();

      const { rerender } = render(<LoadMoreButton onClick={handleClick1} />);

      rerender(<LoadMoreButton onClick={handleClick2} />);

      expect(screen.getByRole("button")).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("should handle undefined children gracefully", () => {
      const handleClick = jest.fn();

      render(
        <LoadMoreButton onClick={handleClick}>{undefined}</LoadMoreButton>
      );

      expect(screen.getByText("Load More...")).toBeInTheDocument();
    });

    it("should handle null children gracefully", () => {
      const handleClick = jest.fn();

      render(<LoadMoreButton onClick={handleClick}>{null}</LoadMoreButton>);

      // When null is passed as children, it overrides the default prop
      // React doesn't render null, so button will be empty
      const button = screen.getByRole("button");
      expect(button).toBeInTheDocument();
      expect(button.textContent).toBe("");
    });

    it("should handle empty string children", () => {
      const handleClick = jest.fn();

      render(<LoadMoreButton onClick={handleClick}>{""}</LoadMoreButton>);

      // Empty string overrides default prop, React renders empty string
      const button = screen.getByRole("button");
      expect(button).toBeInTheDocument();
      expect(button.textContent).toBe("");
    });

    it("should handle boolean children", () => {
      const handleClick = jest.fn();

      render(<LoadMoreButton onClick={handleClick}>{false}</LoadMoreButton>);

      // Boolean false overrides default prop, React doesn't render false
      const button = screen.getByRole("button");
      expect(button).toBeInTheDocument();
      expect(button.textContent).toBe("");
    });

    it("should handle number children", () => {
      const handleClick = jest.fn();

      render(<LoadMoreButton onClick={handleClick}>{42}</LoadMoreButton>);

      expect(screen.getByText("42")).toBeInTheDocument();
    });

    it("should handle whitespace-only children", () => {
      const handleClick = jest.fn();

      render(<LoadMoreButton onClick={handleClick}>{"   "}</LoadMoreButton>);

      // Whitespace is truthy, should render but might get normalized
      const button = screen.getByRole("button");
      expect(button).toBeInTheDocument();
      expect(button.textContent.trim()).toBe("");
    });
  });

  describe("Component Integration", () => {
    it("should work within parent containers", () => {
      const handleClick = jest.fn();

      render(
        <div data-testid="parent-container">
          <LoadMoreButton onClick={handleClick} />
        </div>
      );

      const container = screen.getByTestId("parent-container");
      expect(container).toContainElement(screen.getByRole("button"));
    });

    it("should maintain proper layout within flex containers", () => {
      const handleClick = jest.fn();
      const { container } = render(
        <div className="flex flex-col">
          <LoadMoreButton onClick={handleClick} />
        </div>
      );

      const wrapper = container.querySelector(".flex.justify-center");
      expect(wrapper).toBeInTheDocument();
    });

    it("should handle multiple LoadMoreButton components", () => {
      const handleClick1 = jest.fn();
      const handleClick2 = jest.fn();

      render(
        <div>
          <LoadMoreButton onClick={handleClick1}>Load First</LoadMoreButton>
          <LoadMoreButton onClick={handleClick2}>Load Second</LoadMoreButton>
        </div>
      );

      expect(screen.getByText("Load First")).toBeInTheDocument();
      expect(screen.getByText("Load Second")).toBeInTheDocument();
    });
  });
});
