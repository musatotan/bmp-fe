/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Toast } from "@/components/ui/Toast";

describe("Toast Component", () => {
  beforeEach(() => {
    jest.clearAllTimers();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  describe("Basic Rendering", () => {
    it("should render toast with title only", () => {
      render(<Toast title="Test Toast" />);

      expect(screen.getByText("Test Toast")).toBeInTheDocument();
    });

    it("should render toast with description only", () => {
      render(<Toast description="Test description" />);

      expect(screen.getByText("Test description")).toBeInTheDocument();
    });

    it("should render toast with both title and description", () => {
      render(<Toast title="Test Title" description="Test description" />);

      expect(screen.getByText("Test Title")).toBeInTheDocument();
      expect(screen.getByText("Test description")).toBeInTheDocument();
    });

    it("should render without title and description", () => {
      const { container } = render(<Toast />);

      expect(container.firstChild).toBeInTheDocument();
    });

    it("should forward ref correctly", () => {
      const ref = { current: null };
      render(<Toast ref={ref} title="Ref Test" />);

      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });
  });

  describe("Variant Styles", () => {
    it("should render info variant by default", () => {
      const { container } = render(<Toast title="Info Toast" />);

      const toast = container.firstChild;
      expect(toast).toHaveClass(
        "bg-blue-100",
        "border-blue-300",
        "text-blue-900"
      );
    });

    it("should render success variant", () => {
      const { container } = render(<Toast title="Success" variant="success" />);

      const toast = container.firstChild;
      expect(toast).toHaveClass(
        "bg-green-100",
        "border-green-300",
        "text-green-900"
      );
    });

    it("should render error variant", () => {
      const { container } = render(<Toast title="Error" variant="error" />);

      const toast = container.firstChild;
      expect(toast).toHaveClass("bg-red-100", "border-red-300", "text-red-900");
    });

    it("should render warning variant", () => {
      const { container } = render(<Toast title="Warning" variant="warning" />);

      const toast = container.firstChild;
      expect(toast).toHaveClass(
        "bg-yellow-100",
        "border-yellow-300",
        "text-yellow-900"
      );
    });
  });

  describe("Icons", () => {
    it("should show Info icon for info variant", () => {
      const { container } = render(<Toast title="Info" variant="info" />);

      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
    });

    it("should show CheckCircle icon for success variant", () => {
      const { container } = render(<Toast title="Success" variant="success" />);

      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
    });

    it("should show AlertCircle icon for error variant", () => {
      const { container } = render(<Toast title="Error" variant="error" />);

      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
    });

    it("should show AlertCircle icon for warning variant", () => {
      const { container } = render(<Toast title="Warning" variant="warning" />);

      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
    });
  });

  describe("Close Button", () => {
    it("should render close button when onClose is provided", () => {
      const handleClose = jest.fn();
      render(<Toast title="Closable" onClose={handleClose} />);

      const closeButton = screen.getByRole("button");
      expect(closeButton).toBeInTheDocument();
    });

    it("should not render close button when onClose is not provided", () => {
      render(<Toast title="Not Closable" />);

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("should call onClose when close button is clicked", async () => {
      const handleClose = jest.fn();
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

      render(<Toast title="Test" onClose={handleClose} />);

      const closeButton = screen.getByRole("button");
      await user.click(closeButton);

      expect(handleClose).toHaveBeenCalledTimes(1);
    });

    it("should show X icon in close button", () => {
      const handleClose = jest.fn();
      render(<Toast title="Test" onClose={handleClose} />);

      const button = screen.getByRole("button");
      const svg = button.querySelector("svg");
      expect(svg).toBeInTheDocument();
    });
  });

  describe("Auto Close Functionality", () => {
    it("should auto close after default duration (3000ms)", () => {
      const handleClose = jest.fn();

      render(<Toast title="Auto Close" onClose={handleClose} />);

      expect(handleClose).not.toHaveBeenCalled();

      jest.advanceTimersByTime(3000);

      expect(handleClose).toHaveBeenCalledTimes(1);
    });

    it("should auto close after custom duration", () => {
      const handleClose = jest.fn();

      render(
        <Toast title="Custom Duration" onClose={handleClose} duration={1000} />
      );

      expect(handleClose).not.toHaveBeenCalled();

      jest.advanceTimersByTime(1000);

      expect(handleClose).toHaveBeenCalledTimes(1);
    });

    it("should not auto close when autoClose is false", () => {
      const handleClose = jest.fn();

      render(
        <Toast title="No Auto Close" onClose={handleClose} autoClose={false} />
      );

      jest.advanceTimersByTime(5000);

      expect(handleClose).not.toHaveBeenCalled();
    });

    it("should not auto close when onClose is not provided", () => {
      const consoleSpy = jest
        .spyOn(console, "error")
        .mockImplementation(() => {});

      render(<Toast title="No Handler" autoClose={true} duration={1000} />);

      jest.advanceTimersByTime(1000);

      // Should not crash or throw errors
      expect(consoleSpy).not.toHaveBeenCalled();

      consoleSpy.mockRestore();
    });

    it("should clear timer when component unmounts", () => {
      const handleClose = jest.fn();
      const { unmount } = render(
        <Toast title="Unmount Test" onClose={handleClose} />
      );

      unmount();

      jest.advanceTimersByTime(3000);

      expect(handleClose).not.toHaveBeenCalled();
    });
  });

  describe("Content Structure", () => {
    it("should render title with proper styling", () => {
      render(<Toast title="Styled Title" />);

      const title = screen.getByText("Styled Title");
      expect(title).toHaveClass("font-semibold", "text-sm");
    });

    it("should render description with proper styling", () => {
      render(<Toast description="Styled Description" />);

      const description = screen.getByText("Styled Description");
      expect(description).toHaveClass("text-sm", "opacity-90");
    });

    it("should maintain proper content hierarchy", () => {
      render(<Toast title="Main Title" description="Supporting text" />);

      const title = screen.getByText("Main Title");
      const description = screen.getByText("Supporting text");

      expect(title.compareDocumentPosition(description)).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING
      );
    });
  });

  describe("Positioning and Layout", () => {
    it("should have fixed positioning", () => {
      const { container } = render(<Toast title="Positioned" />);

      const toast = container.firstChild;
      expect(toast).toHaveClass("fixed", "bottom-4", "right-4");
    });

    it("should have high z-index for overlay", () => {
      const { container } = render(<Toast title="High Z-Index" />);

      const toast = container.firstChild;
      expect(toast).toHaveClass("z-[9999]");
    });

    it("should have proper layout classes", () => {
      const { container } = render(<Toast title="Layout" />);

      const toast = container.firstChild;
      expect(toast).toHaveClass("flex", "items-center", "gap-3", "p-4");
    });

    it("should have responsive max width", () => {
      const { container } = render(<Toast title="Responsive" />);

      const toast = container.firstChild;
      expect(toast).toHaveClass("max-w-md");
    });
  });

  describe("Custom Props and Styling", () => {
    it("should apply custom className", () => {
      const { container } = render(
        <Toast title="Custom" className="custom-toast" />
      );

      const toast = container.firstChild;
      expect(toast).toHaveClass("custom-toast");
    });

    it("should pass through additional props", () => {
      render(<Toast title="Props" data-testid="custom-toast" role="alert" />);

      const toast = screen.getByTestId("custom-toast");
      expect(toast).toHaveAttribute("role", "alert");
    });

    it("should merge custom classes with default classes", () => {
      const { container } = render(
        <Toast
          title="Merged Classes"
          className="bg-purple-500"
          variant="success"
        />
      );

      const toast = container.firstChild;
      expect(toast).toHaveClass("bg-purple-500");
      expect(toast).toHaveClass("border-green-300"); // Original variant class should remain
    });
  });

  describe("Accessibility", () => {
    it("should be focusable when interactive", () => {
      const handleClose = jest.fn();
      render(<Toast title="Focusable" onClose={handleClose} />);

      const closeButton = screen.getByRole("button");
      closeButton.focus();
      expect(closeButton).toHaveFocus();
    });

    it("should have proper button semantics for close button", () => {
      const handleClose = jest.fn();
      render(<Toast title="Button Semantics" onClose={handleClose} />);

      const closeButton = screen.getByRole("button");
      expect(closeButton).toBeInTheDocument();
      expect(closeButton.tagName).toBe("BUTTON");
    });

    it("should support custom ARIA attributes", () => {
      render(
        <Toast
          title="ARIA Support"
          aria-label="Custom notification"
          role="alert"
        />
      );

      const toast = screen.getByRole("alert");
      expect(toast).toHaveAttribute("aria-label", "Custom notification");
    });
  });

  describe("Multiple Toast Scenarios", () => {
    it("should handle multiple toasts without interference", () => {
      const handleClose1 = jest.fn();
      const handleClose2 = jest.fn();

      render(
        <div>
          <Toast title="Toast 1" onClose={handleClose1} />
          <Toast title="Toast 2" onClose={handleClose2} />
        </div>
      );

      expect(screen.getByText("Toast 1")).toBeInTheDocument();
      expect(screen.getByText("Toast 2")).toBeInTheDocument();

      jest.advanceTimersByTime(3000);

      expect(handleClose1).toHaveBeenCalledTimes(1);
      expect(handleClose2).toHaveBeenCalledTimes(1);
    });

    it("should handle different variants simultaneously", () => {
      render(
        <div>
          <Toast title="Success" variant="success" />
          <Toast title="Error" variant="error" />
          <Toast title="Warning" variant="warning" />
        </div>
      );

      expect(screen.getByText("Success")).toBeInTheDocument();
      expect(screen.getByText("Error")).toBeInTheDocument();
      expect(screen.getByText("Warning")).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("should handle empty strings gracefully", () => {
      render(<Toast title="" description="" />);

      // Should render but with empty content
      const { container } = render(<Toast title="" description="" />);
      expect(container.firstChild).toBeInTheDocument();
    });

    it("should handle very long text content", () => {
      const longTitle = "A".repeat(100);
      const longDescription = "B".repeat(200);

      render(<Toast title={longTitle} description={longDescription} />);

      expect(screen.getByText(longTitle)).toBeInTheDocument();
      expect(screen.getByText(longDescription)).toBeInTheDocument();
    });

    it("should handle zero duration", () => {
      const handleClose = jest.fn();

      render(
        <Toast title="Zero Duration" onClose={handleClose} duration={0} />
      );

      jest.advanceTimersByTime(0);

      expect(handleClose).toHaveBeenCalledTimes(1);
    });

    it("should handle negative duration", () => {
      const handleClose = jest.fn();

      render(
        <Toast
          title="Negative Duration"
          onClose={handleClose}
          duration={-1000}
        />
      );

      // Should still work (setTimeout handles negative values as 0)
      jest.advanceTimersByTime(0);

      expect(handleClose).toHaveBeenCalledTimes(1);
    });
  });
});
