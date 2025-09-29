/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Button from "@/components/ui/Button";

describe("Button Component", () => {
  describe("Basic Rendering", () => {
    it("should render button with children", () => {
      render(<Button>Click me</Button>);

      expect(screen.getByRole("button")).toBeInTheDocument();
      expect(screen.getByText("Click me")).toBeInTheDocument();
    });

    it("should apply custom className", () => {
      render(<Button className="custom-class">Test</Button>);

      const button = screen.getByRole("button");
      expect(button).toHaveClass("custom-class");
    });

    it("should forward ref correctly", () => {
      const ref = { current: null };
      render(<Button ref={ref}>Test</Button>);

      expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    });
  });

  describe("Button Variants", () => {
    it("should render primary variant by default", () => {
      render(<Button>Primary</Button>);

      const button = screen.getByRole("button");
      expect(button).toHaveClass("bg-brand-green", "text-brand-black");
    });

    it("should render secondary variant", () => {
      render(<Button variant="secondary">Secondary</Button>);

      const button = screen.getByRole("button");
      expect(button).toHaveClass("bg-brand-white", "text-brand-black");
    });

    it("should render outline variant", () => {
      render(<Button variant="outline">Outline</Button>);

      const button = screen.getByRole("button");
      expect(button).toHaveClass("bg-transparent", "text-brand-black");
    });

    it("should render ghost variant", () => {
      render(<Button variant="ghost">Ghost</Button>);

      const button = screen.getByRole("button");
      expect(button).toHaveClass("bg-transparent", "border-transparent");
    });
  });

  describe("Button Sizes", () => {
    it("should render medium size by default", () => {
      render(<Button>Medium</Button>);

      const button = screen.getByRole("button");
      expect(button).toHaveClass("text-base", "py-3", "px-6");
    });

    it("should render small size", () => {
      render(<Button size="sm">Small</Button>);

      const button = screen.getByRole("button");
      expect(button).toHaveClass("text-sm", "py-1.5", "px-4");
    });

    it("should render large size", () => {
      render(<Button size="lg">Large</Button>);

      const button = screen.getByRole("button");
      expect(button).toHaveClass("text-lg", "py-4", "px-8");
    });
  });

  describe("Loading State", () => {
    it("should show loading spinner when loading is true", () => {
      render(<Button loading>Loading</Button>);

      const spinner = screen.getByRole("button").querySelector(".animate-spin");
      expect(spinner).toBeInTheDocument();
    });

    it("should be disabled when loading", () => {
      render(<Button loading>Loading</Button>);

      const button = screen.getByRole("button");
      expect(button).toBeDisabled();
    });

    it("should apply disabled styles when loading", () => {
      render(<Button loading>Loading</Button>);

      const button = screen.getByRole("button");
      expect(button).toHaveClass("bg-gray-400", "text-gray-600");
    });

    it("should still show children text with spinner", () => {
      render(<Button loading>Submitting</Button>);

      expect(screen.getByText("Submitting")).toBeInTheDocument();
      expect(
        screen.getByRole("button").querySelector(".animate-spin")
      ).toBeInTheDocument();
    });
  });

  describe("Disabled State", () => {
    it("should be disabled when disabled prop is true", () => {
      render(<Button disabled>Disabled</Button>);

      const button = screen.getByRole("button");
      expect(button).toBeDisabled();
    });

    it("should apply disabled styles", () => {
      render(<Button disabled>Disabled</Button>);

      const button = screen.getByRole("button");
      expect(button).toHaveClass(
        "bg-gray-400",
        "text-gray-600",
        "border-gray-400"
      );
    });

    it("should not be clickable when disabled", async () => {
      const handleClick = jest.fn();
      const user = userEvent.setup();

      render(
        <Button disabled onClick={handleClick}>
          Disabled
        </Button>
      );

      await user.click(screen.getByRole("button"));
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe("Click Events", () => {
    it("should call onClick handler when clicked", async () => {
      const handleClick = jest.fn();
      const user = userEvent.setup();

      render(<Button onClick={handleClick}>Click me</Button>);

      await user.click(screen.getByRole("button"));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("should not call onClick when disabled", async () => {
      const handleClick = jest.fn();
      const user = userEvent.setup();

      render(
        <Button disabled onClick={handleClick}>
          Disabled
        </Button>
      );

      await user.click(screen.getByRole("button"));
      expect(handleClick).not.toHaveBeenCalled();
    });

    it("should not call onClick when loading", async () => {
      const handleClick = jest.fn();
      const user = userEvent.setup();

      render(
        <Button loading onClick={handleClick}>
          Loading
        </Button>
      );

      await user.click(screen.getByRole("button"));
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe("Keyboard Navigation", () => {
    it("should be focusable by default", () => {
      render(<Button>Focus me</Button>);

      const button = screen.getByRole("button");
      button.focus();
      expect(button).toHaveFocus();
    });

    it("should not be focusable when disabled", () => {
      render(<Button disabled>Disabled</Button>);

      const button = screen.getByRole("button");
      button.focus();
      expect(button).not.toHaveFocus();
    });

    it("should trigger onClick on Enter key", async () => {
      const handleClick = jest.fn();
      const user = userEvent.setup();

      render(<Button onClick={handleClick}>Enter me</Button>);

      const button = screen.getByRole("button");
      button.focus();
      await user.keyboard("{Enter}");

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("should trigger onClick on Space key", async () => {
      const handleClick = jest.fn();
      const user = userEvent.setup();

      render(<Button onClick={handleClick}>Space me</Button>);

      const button = screen.getByRole("button");
      button.focus();
      await user.keyboard(" ");

      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });

  describe("HTML Attributes", () => {
    it("should pass through HTML button attributes", () => {
      render(
        <Button
          type="submit"
          name="test-button"
          data-testid="custom-button"
          aria-label="Custom button"
        >
          Submit
        </Button>
      );

      const button = screen.getByRole("button");
      expect(button).toHaveAttribute("type", "submit");
      expect(button).toHaveAttribute("name", "test-button");
      expect(button).toHaveAttribute("data-testid", "custom-button");
      expect(button).toHaveAttribute("aria-label", "Custom button");
    });

    it("should maintain accessibility attributes", () => {
      render(<Button aria-describedby="help-text">Accessible Button</Button>);

      const button = screen.getByRole("button");
      expect(button).toHaveAttribute("aria-describedby", "help-text");
    });
  });

  describe("Variant and Size Combinations", () => {
    it("should combine variant and size correctly", () => {
      render(
        <Button variant="secondary" size="lg">
          Large Secondary
        </Button>
      );

      const button = screen.getByRole("button");
      expect(button).toHaveClass("bg-brand-white", "text-lg", "py-4", "px-8");
    });

    it("should handle all variant-size combinations", () => {
      const variants = ["primary", "secondary", "outline", "ghost"] as const;
      const sizes = ["sm", "md", "lg"] as const;

      variants.forEach((variant) => {
        sizes.forEach((size) => {
          const { unmount } = render(
            <Button variant={variant} size={size}>
              {variant} {size}
            </Button>
          );

          expect(screen.getByRole("button")).toBeInTheDocument();
          unmount();
        });
      });
    });
  });
});
