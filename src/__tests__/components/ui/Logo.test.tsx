/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import React from "react";
import { render, screen } from "@testing-library/react";
import { Logo } from "@/components/ui/Logo";

// Mock Next.js Image component
jest.mock("next/image", () => {
  const MockImage = ({
    src,
    alt,
    width,
    height,
    priority,
    className,
    fill,
    ...props
  }) => {
    const imgProps = {
      src,
      alt,
      ...(width && { width }),
      ...(height && { height }),
      ...(priority && { "data-priority": "true" }),
      ...(fill && { "data-fill": "true" }),
      className,
      ...props,
    };
    return <img {...imgProps} />;
  };
  MockImage.displayName = "Image";
  return MockImage;
});

describe("Logo Component", () => {
  describe("Basic Rendering", () => {
    it("should render with default medium size", () => {
      render(<Logo />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toBeInTheDocument();
      expect(logo).toHaveAttribute("src", "/icons/logo.svg");
      expect(logo).toHaveAttribute("alt", "BMP Logo");
      expect(logo).toHaveAttribute("width", "121");
      expect(logo).toHaveAttribute("height", "30");
    });

    it("should have correct default styling classes", () => {
      render(<Logo />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveClass("h-auto");
    });

    it("should not have priority by default", () => {
      render(<Logo />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).not.toHaveAttribute("data-priority");
    });

    it("should render correct image source", () => {
      render(<Logo />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveAttribute("src", "/icons/logo.svg");
    });
  });

  describe("Size Variants", () => {
    it("should render small size variant", () => {
      render(<Logo size="sm" />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveAttribute("width", "84");
      expect(logo).toHaveAttribute("height", "21");
    });

    it("should render medium size variant", () => {
      render(<Logo size="md" />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveAttribute("width", "121");
      expect(logo).toHaveAttribute("height", "30");
    });

    it("should render large size variant", () => {
      render(<Logo size="lg" />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveAttribute("width", "146");
      expect(logo).toHaveAttribute("height", "37");
    });

    it("should render extra large size variant", () => {
      render(<Logo size="xl" />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveAttribute("width", "222");
      expect(logo).toHaveAttribute("height", "56");
    });

    it("should render full size variant with container div", () => {
      const { container } = render(<Logo size="full" />);

      // Should render div container instead of direct Image
      const wrapper = container.firstChild;
      expect(wrapper.tagName).toBe("DIV");
      expect(wrapper).toHaveClass("relative");

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveAttribute("data-fill", "true");
      expect(logo).toHaveClass("object-contain");
    });
  });

  describe("Numeric Size", () => {
    it("should calculate width correctly for numeric height", () => {
      const height = 50;
      const expectedWidth = Math.round((height * 111) / 28); // ~198

      render(<Logo size={height} />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveAttribute("width", expectedWidth.toString());
      expect(logo).toHaveAttribute("height", height.toString());
    });

    it("should handle small numeric size", () => {
      const height = 14;
      const expectedWidth = Math.round((height * 111) / 28); // ~56

      render(<Logo size={height} />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveAttribute("width", expectedWidth.toString());
      expect(logo).toHaveAttribute("height", height.toString());
    });

    it("should handle large numeric size", () => {
      const height = 100;
      const expectedWidth = Math.round((height * 111) / 28); // ~396

      render(<Logo size={height} />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveAttribute("width", expectedWidth.toString());
      expect(logo).toHaveAttribute("height", height.toString());
    });

    it("should maintain aspect ratio with numeric sizes", () => {
      const heights = [20, 40, 60, 80];

      heights.forEach((height) => {
        const { unmount } = render(<Logo size={height} />);
        const logo = screen.getByRole("img", { name: /bmp logo/i });

        const width = parseInt(logo.getAttribute("width"));
        const actualRatio = width / height;
        const expectedRatio = 111 / 28; // ~3.96

        // Allow small rounding differences
        expect(Math.abs(actualRatio - expectedRatio)).toBeLessThan(0.1);
        unmount();
      });
    });
  });

  describe("Priority Loading", () => {
    it("should set priority when priority prop is true", () => {
      render(<Logo priority={true} />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveAttribute("data-priority", "true");
    });

    it("should not set priority when priority prop is false", () => {
      render(<Logo priority={false} />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).not.toHaveAttribute("data-priority");
    });

    it("should work with priority and different sizes", () => {
      render(<Logo size="lg" priority={true} />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveAttribute("data-priority", "true");
      expect(logo).toHaveAttribute("width", "146");
    });

    it("should work with priority and full size", () => {
      render(<Logo size="full" priority={true} />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveAttribute("data-priority", "true");
      expect(logo).toHaveAttribute("data-fill", "true");
    });
  });

  describe("Custom Styling", () => {
    it("should apply custom className to regular logo", () => {
      const customClass = "border-2 border-red-500";
      render(<Logo className={customClass} />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveClass("border-2", "border-red-500");
    });

    it("should merge custom className with default classes", () => {
      const customClass = "mx-auto";
      render(<Logo className={customClass} />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveClass("mx-auto", "h-auto");
    });

    it("should apply custom className to full size container", () => {
      const customClass = "w-full h-20";
      const { container } = render(
        <Logo size="full" className={customClass} />
      );

      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass("w-full", "h-20", "relative");
    });

    it("should handle empty className", () => {
      render(<Logo className="" />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveClass("h-auto");
    });

    it("should handle undefined className", () => {
      render(<Logo className={undefined} />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveClass("h-auto");
    });
  });

  describe("Additional Props", () => {
    it("should pass through additional HTML attributes", () => {
      render(<Logo data-testid="logo-test" id="main-logo" />);

      const logo = screen.getByTestId("logo-test");
      expect(logo).toHaveAttribute("id", "main-logo");
      expect(logo).toBeInTheDocument();
    });

    it("should pass through event handlers", () => {
      const handleClick = jest.fn();
      render(<Logo onClick={handleClick} />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      logo.click();

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("should pass through ARIA attributes", () => {
      render(<Logo aria-label="Company logo" role="banner" />);

      const logo = screen.getByLabelText("Company logo");
      expect(logo).toHaveAttribute("role", "banner");
    });

    it("should not pass through size prop to DOM", () => {
      render(<Logo size="lg" data-testid="logo-props" />);

      const logo = screen.getByTestId("logo-props");
      expect(logo).not.toHaveAttribute("size");
    });
  });

  describe("Full Size Behavior", () => {
    it("should render container div for full size", () => {
      const { container } = render(<Logo size="full" />);

      const wrapper = container.firstChild;
      expect(wrapper.tagName).toBe("DIV");
      expect(wrapper).toHaveClass("relative");
    });

    it("should render image with fill prop for full size", () => {
      render(<Logo size="full" />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveAttribute("data-fill", "true");
      expect(logo).toHaveClass("object-contain");
    });

    it("should not have width/height attributes for full size", () => {
      render(<Logo size="full" />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).not.toHaveAttribute("width");
      expect(logo).not.toHaveAttribute("height");
    });

    it("should pass props to container for full size", () => {
      render(<Logo size="full" data-testid="full-logo" />);

      const container = screen.getByTestId("full-logo");
      expect(container.tagName).toBe("DIV");
      expect(container).toContainElement(
        screen.getByRole("img", { name: /bmp logo/i })
      );
    });
  });

  describe("Accessibility", () => {
    it("should have meaningful alt text", () => {
      render(<Logo />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveAttribute("alt", "BMP Logo");
    });

    it("should be focusable when interactive", () => {
      render(<Logo tabIndex={0} />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveAttribute("tabIndex", "0");
    });

    it("should support custom alt text via props", () => {
      render(<Logo alt="Business Management Platform" />);

      const logo = screen.getByRole("img", {
        name: /business management platform/i,
      });
      expect(logo).toHaveAttribute("alt", "Business Management Platform");
    });
  });

  describe("Edge Cases", () => {
    it("should handle zero numeric size", () => {
      render(<Logo size={0} />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      // Zero values might not be rendered as attributes by Next.js Image mock
      expect(logo).toBeInTheDocument();
      // Component should still render without crashing
    });

    it("should handle very small numeric size", () => {
      render(<Logo size={1} />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveAttribute("height", "1");
      // Width should be calculated correctly even for small sizes
      expect(parseInt(logo.getAttribute("width"))).toBeGreaterThanOrEqual(0);
    });

    it("should handle very large numeric size", () => {
      const largeSize = 1000;
      render(<Logo size={largeSize} />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveAttribute("height", largeSize.toString());

      const width = parseInt(logo.getAttribute("width"));
      expect(width).toBeGreaterThan(largeSize * 3); // Should be roughly 4x height
    });

    it("should handle negative numeric size gracefully", () => {
      render(<Logo size={-10} />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveAttribute("height", "-10");
      // Component should still render without crashing
      expect(logo).toBeInTheDocument();
    });

    it("should handle decimal numeric size", () => {
      render(<Logo size={25.5} />);

      const logo = screen.getByRole("img", { name: /bmp logo/i });
      expect(logo).toHaveAttribute("height", "25.5");

      const expectedWidth = Math.round((25.5 * 111) / 28);
      expect(logo).toHaveAttribute("width", expectedWidth.toString());
    });
  });

  describe("Size Calculations", () => {
    it("should maintain consistent aspect ratio across all predefined sizes", () => {
      const sizes = ["sm", "md", "lg", "xl"];
      const expectedRatio = 111 / 28;

      sizes.forEach((size) => {
        const { unmount } = render(<Logo size={size} />);
        const logo = screen.getByRole("img", { name: /bmp logo/i });

        const width = parseInt(logo.getAttribute("width"));
        const height = parseInt(logo.getAttribute("height"));
        const actualRatio = width / height;

        // Allow small rounding differences
        expect(Math.abs(actualRatio - expectedRatio)).toBeLessThan(0.1);
        unmount();
      });
    });

    it("should have correct predefined dimensions", () => {
      const expectedSizes = {
        sm: { width: 84, height: 21 },
        md: { width: 121, height: 30 },
        lg: { width: 146, height: 37 },
        xl: { width: 222, height: 56 },
      };

      Object.entries(expectedSizes).forEach(([size, dimensions]) => {
        const { unmount } = render(<Logo size={size} />);
        const logo = screen.getByRole("img", { name: /bmp logo/i });

        expect(logo).toHaveAttribute("width", dimensions.width.toString());
        expect(logo).toHaveAttribute("height", dimensions.height.toString());
        unmount();
      });
    });
  });

  describe("Component Integration", () => {
    it("should work within navigation components", () => {
      render(
        <nav data-testid="navigation">
          <Logo />
        </nav>
      );

      const nav = screen.getByTestId("navigation");
      expect(nav).toContainElement(
        screen.getByRole("img", { name: /bmp logo/i })
      );
    });

    it("should work within header components", () => {
      render(
        <header data-testid="header">
          <Logo size="lg" />
        </header>
      );

      const header = screen.getByTestId("header");
      expect(header).toContainElement(
        screen.getByRole("img", { name: /bmp logo/i })
      );
    });

    it("should work with multiple logo instances", () => {
      render(
        <div>
          <Logo size="sm" data-testid="small-logo" />
          <Logo size="lg" data-testid="large-logo" />
        </div>
      );

      const smallLogo = screen.getByTestId("small-logo");
      const largeLogo = screen.getByTestId("large-logo");

      expect(smallLogo).toHaveAttribute("width", "84");
      expect(largeLogo).toHaveAttribute("width", "146");
    });

    it("should work within link components", () => {
      render(
        <div role="link" data-testid="logo-link">
          <Logo />
        </div>
      );

      const link = screen.getByTestId("logo-link");
      expect(link).toContainElement(
        screen.getByRole("img", { name: /bmp logo/i })
      );
    });
  });
});
