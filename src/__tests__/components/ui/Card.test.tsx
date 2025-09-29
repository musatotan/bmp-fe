/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardRow,
} from "@/components/ui/Card";

describe("Card Component", () => {
  describe("Basic Card Rendering", () => {
    it("should render card with default styling", () => {
      const { container } = render(<Card>Basic Card Content</Card>);

      const card = container.firstChild;
      expect(card).toHaveClass(
        "w-full",
        "rounded-4xl",
        "bg-white",
        "shadow-sm",
        "border",
        "border-brand-black"
      );
      expect(screen.getByText("Basic Card Content")).toBeInTheDocument();
    });

    it("should forward ref correctly", () => {
      const ref = { current: null };
      render(<Card ref={ref}>Ref Test</Card>);

      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it("should pass through HTML attributes", () => {
      render(
        <Card data-testid="custom-card" id="card-1">
          Test Card
        </Card>
      );

      const card = screen.getByTestId("custom-card");
      expect(card).toHaveAttribute("id", "card-1");
      expect(card).toBeInTheDocument();
    });

    it("should handle onClick events", async () => {
      const handleClick = jest.fn();
      const user = userEvent.setup();

      render(<Card onClick={handleClick}>Clickable Card</Card>);

      await user.click(screen.getByText("Clickable Card"));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });

  describe("Padding Variants", () => {
    it("should render medium padding by default", () => {
      const { container } = render(<Card>Default Padding</Card>);

      const card = container.firstChild;
      expect(card).toHaveClass("p-6");
    });

    it("should render no padding", () => {
      const { container } = render(<Card padding="none">No Padding</Card>);

      const card = container.firstChild;
      expect(card).toHaveClass("p-0");
    });

    it("should render small padding", () => {
      const { container } = render(<Card padding="sm">Small Padding</Card>);

      const card = container.firstChild;
      expect(card).toHaveClass("p-4");
    });

    it("should render medium padding explicitly", () => {
      const { container } = render(<Card padding="md">Medium Padding</Card>);

      const card = container.firstChild;
      expect(card).toHaveClass("p-6");
    });

    it("should render large padding", () => {
      const { container } = render(<Card padding="lg">Large Padding</Card>);

      const card = container.firstChild;
      expect(card).toHaveClass("p-8");
    });
  });

  describe("Shadow Variants", () => {
    it("should render small shadow by default", () => {
      const { container } = render(<Card>Default Shadow</Card>);

      const card = container.firstChild;
      expect(card).toHaveClass("shadow-sm");
    });

    it("should render no shadow", () => {
      const { container } = render(<Card shadow="none">No Shadow</Card>);

      const card = container.firstChild;
      expect(card).toHaveClass("shadow-none");
    });

    it("should render small shadow explicitly", () => {
      const { container } = render(<Card shadow="sm">Small Shadow</Card>);

      const card = container.firstChild;
      expect(card).toHaveClass("shadow-sm");
    });

    it("should render medium shadow", () => {
      const { container } = render(<Card shadow="md">Medium Shadow</Card>);

      const card = container.firstChild;
      expect(card).toHaveClass("shadow-md");
    });

    it("should render large shadow", () => {
      const { container } = render(<Card shadow="lg">Large Shadow</Card>);

      const card = container.firstChild;
      expect(card).toHaveClass("shadow-lg");
    });
  });

  describe("Custom Styling", () => {
    it("should apply custom className", () => {
      const { container } = render(
        <Card className="bg-red-500">Custom Styled</Card>
      );

      const card = container.firstChild;
      expect(card).toHaveClass("bg-red-500");
    });

    it("should merge custom classes with default classes", () => {
      const { container } = render(
        <Card className="border-red-500">Custom Border</Card>
      );

      const card = container.firstChild;
      expect(card).toHaveClass("border-red-500", "w-full", "rounded-4xl");
    });

    it("should combine variants with custom classes", () => {
      const { container } = render(
        <Card padding="lg" shadow="md" className="bg-blue-100">
          Combined Styling
        </Card>
      );

      const card = container.firstChild;
      expect(card).toHaveClass("p-8", "shadow-md", "bg-blue-100");
    });
  });

  describe("Content Rendering", () => {
    it("should render text content", () => {
      render(<Card>Simple text content</Card>);

      expect(screen.getByText("Simple text content")).toBeInTheDocument();
    });

    it("should render complex JSX content", () => {
      render(
        <Card>
          <div>
            <h2>Title</h2>
            <p>Description</p>
            <button>Action</button>
          </div>
        </Card>
      );

      expect(screen.getByText("Title")).toBeInTheDocument();
      expect(screen.getByText("Description")).toBeInTheDocument();
      expect(screen.getByRole("button")).toBeInTheDocument();
    });

    it("should render multiple children", () => {
      render(
        <Card>
          <span>First child</span>
          <span>Second child</span>
          <span>Third child</span>
        </Card>
      );

      expect(screen.getByText("First child")).toBeInTheDocument();
      expect(screen.getByText("Second child")).toBeInTheDocument();
      expect(screen.getByText("Third child")).toBeInTheDocument();
    });
  });
});

describe("CardHeader Component", () => {
  describe("Basic Rendering", () => {
    it("should render header with default styling", () => {
      const { container } = render(<CardHeader>Header Content</CardHeader>);

      const header = container.firstChild;
      expect(header).toHaveClass("pb-4", "border-b", "border-gray-100");
      expect(screen.getByText("Header Content")).toBeInTheDocument();
    });

    it("should forward ref correctly", () => {
      const ref = { current: null };
      render(<CardHeader ref={ref}>Ref Test</CardHeader>);

      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it("should pass through HTML attributes", () => {
      render(<CardHeader data-testid="card-header">Header</CardHeader>);

      expect(screen.getByTestId("card-header")).toBeInTheDocument();
    });

    it("should apply custom className", () => {
      const { container } = render(
        <CardHeader className="bg-gray-50">Custom Header</CardHeader>
      );

      const header = container.firstChild;
      expect(header).toHaveClass("bg-gray-50", "pb-4", "border-b");
    });
  });
});

describe("CardTitle Component", () => {
  describe("Basic Rendering", () => {
    it("should render as h3 element with default styling", () => {
      render(<CardTitle>Card Title</CardTitle>);

      const title = screen.getByRole("heading", { level: 3 });
      expect(title).toBeInTheDocument();
      expect(title).toHaveClass("text-xl", "font-semibold", "text-gray-900");
      expect(title).toHaveTextContent("Card Title");
    });

    it("should forward ref correctly", () => {
      const ref = { current: null };
      render(<CardTitle ref={ref}>Ref Test</CardTitle>);

      expect(ref.current).toBeInstanceOf(HTMLHeadingElement);
    });

    it("should pass through HTML attributes", () => {
      render(<CardTitle id="card-title">Title</CardTitle>);

      const title = screen.getByRole("heading", { level: 3 });
      expect(title).toHaveAttribute("id", "card-title");
    });

    it("should apply custom className", () => {
      render(<CardTitle className="text-blue-600">Custom Title</CardTitle>);

      const title = screen.getByRole("heading", { level: 3 });
      expect(title).toHaveClass("text-blue-600", "text-xl", "font-semibold");
    });
  });
});

describe("CardContent Component", () => {
  describe("Basic Rendering", () => {
    it("should render content with default styling", () => {
      const { container } = render(<CardContent>Content Area</CardContent>);

      const content = container.firstChild;
      expect(content).toHaveClass("pt-4");
      expect(screen.getByText("Content Area")).toBeInTheDocument();
    });

    it("should forward ref correctly", () => {
      const ref = { current: null };
      render(<CardContent ref={ref}>Ref Test</CardContent>);

      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it("should pass through HTML attributes", () => {
      render(<CardContent data-testid="card-content">Content</CardContent>);

      expect(screen.getByTestId("card-content")).toBeInTheDocument();
    });

    it("should apply custom className", () => {
      const { container } = render(
        <CardContent className="bg-gray-50">Custom Content</CardContent>
      );

      const content = container.firstChild;
      expect(content).toHaveClass("bg-gray-50", "pt-4");
    });
  });
});

describe("CardRow Component", () => {
  describe("Basic Rendering", () => {
    it("should render row with label and value", () => {
      render(<CardRow label="Name" value="John Doe" />);

      expect(screen.getByText("Name")).toBeInTheDocument();
      expect(screen.getByText("John Doe")).toBeInTheDocument();
    });

    it("should have correct styling classes", () => {
      const { container } = render(
        <CardRow label="Email" value="john@example.com" />
      );

      const row = container.firstChild;
      expect(row).toHaveClass(
        "flex",
        "justify-between",
        "items-center",
        "py-3",
        "border-b",
        "border-gray-50",
        "last:border-b-0"
      );
    });

    it("should style label and value correctly", () => {
      render(<CardRow label="Phone" value="+1234567890" />);

      const label = screen.getByText("Phone");
      const value = screen.getByText("+1234567890");

      expect(label).toHaveClass("text-gray-600", "font-medium");
      expect(value).toHaveClass("text-gray-900", "text-right");
    });

    it("should forward ref correctly", () => {
      const ref = { current: null };
      render(<CardRow ref={ref} label="Test" value="Value" />);

      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it("should pass through HTML attributes", () => {
      render(<CardRow label="Test" value="Value" data-testid="card-row" />);

      expect(screen.getByTestId("card-row")).toBeInTheDocument();
    });

    it("should apply custom className", () => {
      const { container } = render(
        <CardRow label="Custom" value="Row" className="bg-blue-50" />
      );

      const row = container.firstChild;
      expect(row).toHaveClass("bg-blue-50", "flex", "justify-between");
    });

    it("should handle long text content", () => {
      const longValue =
        "This is a very long value that should wrap or truncate properly in the card row layout";

      render(<CardRow label="Description" value={longValue} />);

      expect(screen.getByText("Description")).toBeInTheDocument();
      expect(screen.getByText(longValue)).toBeInTheDocument();
    });
  });
});

describe("Card Composition", () => {
  describe("Full Card Structure", () => {
    it("should render complete card with all components", () => {
      render(
        <Card>
          <CardHeader>
            <CardTitle>User Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <CardRow label="Name" value="John Doe" />
            <CardRow label="Email" value="john@example.com" />
            <CardRow label="Phone" value="+1234567890" />
          </CardContent>
        </Card>
      );

      expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(
        "User Profile"
      );
      expect(screen.getByText("Name")).toBeInTheDocument();
      expect(screen.getByText("John Doe")).toBeInTheDocument();
      expect(screen.getByText("Email")).toBeInTheDocument();
      expect(screen.getByText("john@example.com")).toBeInTheDocument();
      expect(screen.getByText("Phone")).toBeInTheDocument();
      expect(screen.getByText("+1234567890")).toBeInTheDocument();
    });

    it("should maintain proper hierarchy and styling", () => {
      const { container } = render(
        <Card padding="lg" shadow="md">
          <CardHeader>
            <CardTitle>Test Card</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Content goes here</p>
          </CardContent>
        </Card>
      );

      const card = container.firstChild;
      expect(card).toHaveClass("p-8", "shadow-md");

      // Find the CardHeader element by looking for the element with CardHeader classes
      const headerElements = container.querySelectorAll(".pb-4.border-b");
      expect(headerElements).toHaveLength(1);
      expect(headerElements[0]).toHaveClass(
        "pb-4",
        "border-b",
        "border-gray-100"
      );

      // Find the CardContent element
      const contentElements = container.querySelectorAll(".pt-4");
      expect(contentElements).toHaveLength(1);
      expect(contentElements[0]).toHaveClass("pt-4");
    });

    it("should work without header", () => {
      render(
        <Card>
          <CardContent>
            <p>Direct content without header</p>
          </CardContent>
        </Card>
      );

      expect(
        screen.getByText("Direct content without header")
      ).toBeInTheDocument();
    });

    it("should work without structured content", () => {
      render(
        <Card>
          <div>
            <h4>Custom Structure</h4>
            <p>Custom content layout</p>
          </div>
        </Card>
      );

      expect(screen.getByText("Custom Structure")).toBeInTheDocument();
      expect(screen.getByText("Custom content layout")).toBeInTheDocument();
    });
  });

  describe("Multiple CardRows", () => {
    it("should render multiple rows with proper borders", () => {
      const { container } = render(
        <CardContent>
          <CardRow label="First" value="1" />
          <CardRow label="Second" value="2" />
          <CardRow label="Third" value="3" />
        </CardContent>
      );

      const rows = container.querySelectorAll(".flex.justify-between");
      expect(rows).toHaveLength(3);

      // All rows should have border except potentially the last one due to last:border-b-0
      rows.forEach((row) => {
        expect(row).toHaveClass("border-b", "border-gray-50");
      });
    });

    it("should handle empty content gracefully", () => {
      render(
        <Card>
          <CardHeader>
            <CardTitle>Empty Card</CardTitle>
          </CardHeader>
          <CardContent>{/* Empty content */}</CardContent>
        </Card>
      );

      expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(
        "Empty Card"
      );
    });
  });

  describe("Accessibility", () => {
    it("should maintain proper heading hierarchy", () => {
      render(
        <Card>
          <CardHeader>
            <CardTitle>Accessible Card</CardTitle>
          </CardHeader>
          <CardContent>
            <CardRow label="Status" value="Active" />
          </CardContent>
        </Card>
      );

      const title = screen.getByRole("heading", { level: 3 });
      expect(title).toHaveTextContent("Accessible Card");
    });

    it("should support ARIA attributes", () => {
      render(
        <Card role="article" aria-labelledby="card-title">
          <CardHeader>
            <CardTitle id="card-title">Article Card</CardTitle>
          </CardHeader>
        </Card>
      );

      const card = screen.getByRole("article");
      expect(card).toHaveAttribute("aria-labelledby", "card-title");

      const title = screen.getByRole("heading", { level: 3 });
      expect(title).toHaveAttribute("id", "card-title");
    });

    it("should be keyboard navigable when interactive", async () => {
      const handleClick = jest.fn();
      const user = userEvent.setup();

      render(
        <Card
          onClick={handleClick}
          tabIndex={0}
          role="button"
          aria-label="Clickable card"
        >
          Interactive Card
        </Card>
      );

      const card = screen.getByRole("button");
      await user.click(card);
      expect(handleClick).toHaveBeenCalledTimes(1);

      card.focus();
      expect(card).toHaveFocus();
    });
  });

  describe("Edge Cases", () => {
    it("should handle special characters in content", () => {
      render(
        <Card>
          <CardRow
            label="Special & Characters"
            value="<script>alert('test')</script>"
          />
        </Card>
      );

      expect(screen.getByText("Special & Characters")).toBeInTheDocument();
      expect(
        screen.getByText("<script>alert('test')</script>")
      ).toBeInTheDocument();
    });

    it("should handle empty label and value", () => {
      const { container } = render(<CardRow label="" value="" />);

      const row = container.querySelector(".flex.justify-between");
      expect(row).toBeInTheDocument();
      expect(row).toHaveClass("flex", "justify-between", "items-center");

      // Check that spans are rendered even with empty content
      const spans = row.querySelectorAll("span");
      expect(spans).toHaveLength(2);
    });

    it("should handle numeric values", () => {
      render(
        <CardContent>
          <CardRow label="Count" value="42" />
          <CardRow label="Price" value="$99.99" />
        </CardContent>
      );

      expect(screen.getByText("Count")).toBeInTheDocument();
      expect(screen.getByText("42")).toBeInTheDocument();
      expect(screen.getByText("Price")).toBeInTheDocument();
      expect(screen.getByText("$99.99")).toBeInTheDocument();
    });
  });
});
