/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import React from "react";
import { render, screen } from "@testing-library/react";
import { EmptyState } from "@/components/ui/EmptyState";

describe("EmptyState Component", () => {
  describe("Basic Rendering", () => {
    it("should render with default empty state", () => {
      render(<EmptyState />);

      expect(screen.getByText("No submissions found")).toBeInTheDocument();
      expect(
        screen.getByText("No submissions have been submitted yet.")
      ).toBeInTheDocument();
    });

    it("should render as Card component with CardContent", () => {
      const { container } = render(<EmptyState />);

      // Should have Card wrapper classes
      const card = container.querySelector(".w-full.rounded-4xl.bg-white");
      expect(card).toBeInTheDocument();

      // Should have CardContent classes
      const content = container.querySelector(".text-center.py-12");
      expect(content).toBeInTheDocument();
    });

    it("should render title as h3 element with correct styling", () => {
      render(<EmptyState />);

      const title = screen.getByRole("heading", { level: 3 });
      expect(title).toBeInTheDocument();
      expect(title).toHaveClass(
        "text-lg",
        "font-semibold",
        "text-gray-800",
        "mb-2"
      );
      expect(title).toHaveTextContent("No submissions found");
    });

    it("should render description paragraph with correct styling", () => {
      render(<EmptyState />);

      const description = screen.getByText(
        "No submissions have been submitted yet."
      );
      expect(description.tagName).toBe("P");
      expect(description).toHaveClass("text-gray-600", "mb-4");
    });
  });

  describe("Search Result Mode", () => {
    it("should render search result state without search term", () => {
      render(<EmptyState isSearchResult={true} />);

      expect(screen.getByText("No submissions found")).toBeInTheDocument();
      expect(
        screen.getByText('No submissions found for ""')
      ).toBeInTheDocument();
    });

    it("should render search result state with search term", () => {
      const searchTerm = "John Doe";
      render(<EmptyState isSearchResult={true} searchTerm={searchTerm} />);

      expect(screen.getByText("No submissions found")).toBeInTheDocument();
      expect(
        screen.getByText(`No submissions found for "${searchTerm}"`)
      ).toBeInTheDocument();
    });

    it("should render search result state with empty search term", () => {
      render(<EmptyState isSearchResult={true} searchTerm="" />);

      expect(screen.getByText("No submissions found")).toBeInTheDocument();
      expect(
        screen.getByText('No submissions found for ""')
      ).toBeInTheDocument();
    });

    it("should render search result state with special characters in search term", () => {
      const searchTerm = "test@example.com & <special>";
      render(<EmptyState isSearchResult={true} searchTerm={searchTerm} />);

      expect(screen.getByText("No submissions found")).toBeInTheDocument();
      expect(
        screen.getByText(`No submissions found for "${searchTerm}"`)
      ).toBeInTheDocument();
    });

    it("should render search result state with long search term", () => {
      const searchTerm =
        "This is a very long search term that might wrap to multiple lines";
      render(<EmptyState isSearchResult={true} searchTerm={searchTerm} />);

      expect(screen.getByText("No submissions found")).toBeInTheDocument();
      expect(
        screen.getByText(`No submissions found for "${searchTerm}"`)
      ).toBeInTheDocument();
    });
  });

  describe("Custom Content", () => {
    it("should render custom title and description", () => {
      const customTitle = "Custom Empty State";
      const customDescription =
        "This is a custom description for the empty state.";

      render(
        <EmptyState title={customTitle} description={customDescription} />
      );

      expect(screen.getByText(customTitle)).toBeInTheDocument();
      expect(screen.getByText(customDescription)).toBeInTheDocument();
    });

    it("should render custom title with default description", () => {
      const customTitle = "Custom Title Only";

      render(<EmptyState title={customTitle} />);

      expect(screen.getByText(customTitle)).toBeInTheDocument();
      expect(
        screen.getByText("No submissions have been submitted yet.")
      ).toBeInTheDocument();
    });

    it("should render custom description with default title", () => {
      const customDescription = "Custom description only.";

      render(<EmptyState description={customDescription} />);

      expect(screen.getByText("No submissions found")).toBeInTheDocument();
      expect(screen.getByText(customDescription)).toBeInTheDocument();
    });

    it("should override search result defaults with custom content", () => {
      const customTitle = "Search Override";
      const customDescription = "Custom search description.";

      render(
        <EmptyState
          isSearchResult={true}
          searchTerm="test"
          title={customTitle}
          description={customDescription}
        />
      );

      expect(screen.getByText(customTitle)).toBeInTheDocument();
      expect(screen.getByText(customDescription)).toBeInTheDocument();
      // Should not show default search result text
      expect(screen.queryByText("No Results Found")).not.toBeInTheDocument();
      expect(
        screen.queryByText('No submissions match your search term "test".')
      ).not.toBeInTheDocument();
    });

    it("should handle empty custom title and description", () => {
      render(<EmptyState title="" description="" />);

      // Component uses OR operator, so empty string falls back to defaults
      const title = screen.getByRole("heading", { level: 3 });
      expect(title).toHaveTextContent("No submissions found");

      const description = screen.getByText(
        "No registration forms have been submitted yet."
      );
      expect(description).toBeInTheDocument();
    });
  });

  describe("Custom Styling", () => {
    it("should apply custom className to Card wrapper", () => {
      const customClass = "bg-red-500 p-8";
      const { container } = render(<EmptyState className={customClass} />);

      const card = container.firstChild;
      expect(card).toHaveClass("bg-red-500", "p-8");
    });

    it("should merge custom className with default Card classes", () => {
      const customClass = "border-red-500";
      const { container } = render(<EmptyState className={customClass} />);

      const card = container.firstChild;
      expect(card).toHaveClass(
        "border-red-500",
        "w-full",
        "rounded-4xl",
        "bg-white"
      );
    });

    it("should handle empty className", () => {
      const { container } = render(<EmptyState className="" />);

      const card = container.firstChild;
      expect(card).toHaveClass("w-full", "rounded-4xl", "bg-white");
    });

    it("should handle undefined className", () => {
      const { container } = render(<EmptyState className={undefined} />);

      const card = container.firstChild;
      expect(card).toBeInTheDocument();
    });
  });

  describe("Content Structure", () => {
    it("should maintain proper content hierarchy", () => {
      render(<EmptyState />);

      const title = screen.getByRole("heading", { level: 3 });
      const description = screen.getByText(
        "No registration forms have been submitted yet."
      );

      // Title should come before description in DOM
      expect(
        title.compareDocumentPosition(description) &
          Node.DOCUMENT_POSITION_FOLLOWING
      ).toBeTruthy();
    });

    it("should center align content", () => {
      const { container } = render(<EmptyState />);

      const content = container.querySelector(".text-center");
      expect(content).toBeInTheDocument();
      expect(content).toHaveClass("py-12");
    });

    it("should have proper spacing between elements", () => {
      render(<EmptyState />);

      const title = screen.getByRole("heading", { level: 3 });
      const description = screen.getByText(
        "No registration forms have been submitted yet."
      );

      expect(title).toHaveClass("mb-2");
      expect(description).toHaveClass("mb-4");
    });
  });

  describe("Accessibility", () => {
    it("should have proper heading structure", () => {
      render(<EmptyState />);

      const heading = screen.getByRole("heading", { level: 3 });
      expect(heading).toBeInTheDocument();
      expect(heading).toHaveTextContent("No Submissions Yet");
    });

    it("should be readable by screen readers", () => {
      render(<EmptyState />);

      const title = screen.getByRole("heading", { level: 3 });
      const description = screen.getByText(
        "No registration forms have been submitted yet."
      );

      expect(title).toBeVisible();
      expect(description).toBeVisible();
    });

    it("should support ARIA attributes when needed", () => {
      render(
        <EmptyState
          title="Custom Title"
          description="Custom description for testing accessibility."
        />
      );

      const heading = screen.getByRole("heading", { level: 3 });
      expect(heading).toHaveTextContent("Custom Title");
    });
  });

  describe("Different State Combinations", () => {
    it("should handle search result with custom title only", () => {
      render(
        <EmptyState
          isSearchResult={true}
          searchTerm="test"
          title="Custom Search Title"
        />
      );

      expect(screen.getByText("Custom Search Title")).toBeInTheDocument();
      expect(
        screen.getByText('No submissions match your search term "test".')
      ).toBeInTheDocument();
    });

    it("should handle search result with custom description only", () => {
      render(
        <EmptyState
          isSearchResult={true}
          searchTerm="test"
          description="Custom search description"
        />
      );

      expect(screen.getByText("No Results Found")).toBeInTheDocument();
      expect(screen.getByText("Custom search description")).toBeInTheDocument();
    });

    it("should handle non-search result with custom content", () => {
      render(
        <EmptyState
          isSearchResult={false}
          title="No Data Available"
          description="Please add some data to see results."
        />
      );

      expect(screen.getByText("No Data Available")).toBeInTheDocument();
      expect(
        screen.getByText("Please add some data to see results.")
      ).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("should handle null props gracefully", () => {
      render(<EmptyState title={null} description={null} />);

      // Should fall back to defaults
      expect(screen.getByText("No Submissions Yet")).toBeInTheDocument();
      expect(
        screen.getByText("No registration forms have been submitted yet.")
      ).toBeInTheDocument();
    });

    it("should handle very long custom content", () => {
      const longTitle = "A".repeat(100);
      const longDescription = "B".repeat(500);

      render(<EmptyState title={longTitle} description={longDescription} />);

      expect(screen.getByText(longTitle)).toBeInTheDocument();
      expect(screen.getByText(longDescription)).toBeInTheDocument();
    });

    it("should handle special characters in custom content", () => {
      const specialTitle = 'Title with <tags> & "quotes" & symbols ©';
      const specialDescription =
        'Description with HTML <script>alert("test")</script> content';

      render(
        <EmptyState title={specialTitle} description={specialDescription} />
      );

      expect(screen.getByText(specialTitle)).toBeInTheDocument();
      expect(screen.getByText(specialDescription)).toBeInTheDocument();
    });

    it("should handle numeric search terms", () => {
      render(<EmptyState isSearchResult={true} searchTerm="12345" />);

      expect(screen.getByText("No Results Found")).toBeInTheDocument();
      expect(
        screen.getByText('No submissions match your search term "12345".')
      ).toBeInTheDocument();
    });

    it("should handle boolean props explicitly", () => {
      // Test explicit false
      render(<EmptyState isSearchResult={false} />);
      expect(screen.getByText("No Submissions Yet")).toBeInTheDocument();

      // Test explicit true
      render(<EmptyState isSearchResult={true} />);
      expect(screen.getByText("No Results Found")).toBeInTheDocument();
    });

    it("should handle whitespace-only content", () => {
      const { container } = render(
        <EmptyState title="   " description="   " />
      );

      // Whitespace strings are truthy, so they should be rendered
      const title = screen.getByRole("heading", { level: 3 });
      expect(title.textContent).toBe("   ");

      // Find paragraph by class since whitespace gets normalized
      const description = container.querySelector("p.text-gray-600");
      expect(description).toBeInTheDocument();
      expect(description.textContent).toBe("   ");
    });
  });

  describe("Component Integration", () => {
    it("should work within other components", () => {
      render(
        <div data-testid="parent-container">
          <EmptyState title="Nested Empty State" />
        </div>
      );

      const container = screen.getByTestId("parent-container");
      expect(container).toContainElement(
        screen.getByText("Nested Empty State")
      );
    });

    it("should maintain Card component behavior", () => {
      const { container } = render(<EmptyState />);

      // Should have Card's default classes and structure
      const card = container.firstChild;
      expect(card).toHaveClass(
        "w-full",
        "rounded-4xl",
        "bg-white",
        "shadow-sm",
        "border"
      );
    });

    it("should support multiple EmptyState components", () => {
      render(
        <div>
          <EmptyState title="First Empty State" />
          <EmptyState isSearchResult={true} searchTerm="test" />
        </div>
      );

      expect(screen.getByText("First Empty State")).toBeInTheDocument();
      expect(screen.getByText("No Results Found")).toBeInTheDocument();
      expect(
        screen.getByText('No submissions match your search term "test".')
      ).toBeInTheDocument();
    });
  });
});
