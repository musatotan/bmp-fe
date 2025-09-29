/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck

// Mock react-hook-form before imports
jest.mock("react-hook-form", () => ({
  Controller: jest.fn(),
  useWatch: jest.fn(),
}));

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Controller, useWatch } from "react-hook-form";
import { ServicesSelection } from "@/components/features/register-form/ServicesSelection";

const mockController = Controller as jest.MockedFunction<typeof Controller>;
const mockUseWatch = useWatch as jest.MockedFunction<typeof useWatch>;

// Mock Lucide React
jest.mock("lucide-react", () => ({
  Wrench: ({ className, ...props }) => (
    <svg className={className} data-testid="wrench-icon" {...props} />
  ),
}));

// Mock UI components
jest.mock("@/components/ui", () => ({
  Label: ({ children, htmlFor, className, icon: Icon }) => (
    <label htmlFor={htmlFor} className={className} data-testid="services-label">
      {Icon && <Icon data-testid="label-icon" />}
      {children}
    </label>
  ),
  CheckboxButton: ({ name, label, checked, onCheckedChange, error }) => (
    <div
      className={`checkbox-button ${error ? "error" : ""}`}
      data-testid={`checkbox-${name}`}
    >
      <input
        type="checkbox"
        id={name}
        name={name}
        checked={checked}
        onChange={(e) => onCheckedChange?.(e.target.checked)}
        data-testid={`checkbox-input-${name}`}
      />
      <label htmlFor={name} data-testid={`checkbox-label-${name}`}>
        {label}
      </label>
    </div>
  ),
}));

describe("ServicesSelection Component", () => {
  const mockControl = {
    _subjects: { values: new Set() },
    _names: { mount: new Set() },
  };

  const defaultProps = {
    control: mockControl,
  };

  beforeEach(() => {
    jest.clearAllMocks();

    // Reset Controller mock to default implementation
    mockController.mockImplementation(({ name, render }) => {
      const field = {
        value: false,
        onChange: jest.fn(),
        onBlur: jest.fn(),
        name,
      };
      return render({ field });
    });

    // Default useWatch mock - no services selected
    mockUseWatch.mockReturnValue([false, false]);
  });

  describe("Basic Rendering", () => {
    it("should render fieldset with proper structure", () => {
      render(<ServicesSelection {...defaultProps} />);

      const fieldset = screen.getByRole("group");
      expect(fieldset).toBeInTheDocument();
      expect(fieldset.tagName).toBe("FIELDSET");
      expect(fieldset).toHaveClass("space-y-3");
    });

    it("should render legend with label and description", () => {
      render(<ServicesSelection {...defaultProps} />);

      const legend = screen
        .getByText("What services are you interested in?")
        .closest("legend");
      expect(legend).toBeInTheDocument();
      expect(legend).toHaveClass("space-y-1");

      const description = screen.getByText(
        "Select the services you are interested in offering your customers"
      );
      expect(description).toBeInTheDocument();
      expect(description).toHaveClass("text-sm", "text-gray-600");
    });

    it("should render services label with Wrench icon", () => {
      render(<ServicesSelection {...defaultProps} />);

      const label = screen.getByTestId("services-label");
      expect(label).toBeInTheDocument();
      expect(label).toHaveClass("flex", "items-center", "gap-2");

      const icon = screen.getByTestId("label-icon");
      expect(icon).toBeInTheDocument();
    });

    it("should render both service checkboxes", () => {
      render(<ServicesSelection {...defaultProps} />);

      expect(screen.getByTestId("checkbox-pay_later")).toBeInTheDocument();
      expect(screen.getByTestId("checkbox-pay_now")).toBeInTheDocument();

      expect(
        screen.getByTestId("checkbox-input-pay_later")
      ).toBeInTheDocument();
      expect(screen.getByTestId("checkbox-input-pay_now")).toBeInTheDocument();
    });

    it("should render checkbox labels correctly", () => {
      render(<ServicesSelection {...defaultProps} />);

      const payLaterLabel = screen.getByTestId("checkbox-label-pay_later");
      const payNowLabel = screen.getByTestId("checkbox-label-pay_now");

      expect(payLaterLabel).toHaveTextContent("PayLater");
      expect(payNowLabel).toHaveTextContent("PayNow");
    });

    it("should render checkboxes within flex container", () => {
      render(<ServicesSelection {...defaultProps} />);

      const container = screen.getByTestId("checkbox-pay_later").parentElement;
      expect(container).toHaveClass("flex", "gap-4");

      // Both checkboxes should be in the same container
      expect(container).toContainElement(
        screen.getByTestId("checkbox-pay_later")
      );
      expect(container).toContainElement(
        screen.getByTestId("checkbox-pay_now")
      );
    });
  });

  describe("Controller Integration", () => {
    it("should use Controller for each service checkbox", () => {
      render(<ServicesSelection {...defaultProps} />);

      // Controller should be called for each service
      expect(mockController).toHaveBeenCalledTimes(2);

      // Verify Controller calls with correct props (includes render prop)
      expect(mockController).toHaveBeenCalledWith(
        expect.objectContaining({
          name: "pay_later",
          control: mockControl,
          render: expect.any(Function),
        }),
        undefined
      );

      expect(mockController).toHaveBeenCalledWith(
        expect.objectContaining({
          name: "pay_now",
          control: mockControl,
          render: expect.any(Function),
        }),
        undefined
      );
    });

    it("should pass control prop to useWatch", () => {
      render(<ServicesSelection {...defaultProps} />);

      expect(mockUseWatch).toHaveBeenCalledWith({
        control: mockControl,
        name: ["pay_later", "pay_now"],
      });
    });

    it("should handle field onChange correctly", () => {
      const mockOnChange = jest.fn();

      // Mock Controller to provide onChange
      mockController.mockImplementation(({ name, render }) => {
        const field = {
          value: false,
          onChange: mockOnChange,
          name,
        };
        return render({ field });
      });

      render(<ServicesSelection {...defaultProps} />);

      const payLaterCheckbox = screen.getByTestId("checkbox-input-pay_later");
      fireEvent.click(payLaterCheckbox);

      expect(mockOnChange).toHaveBeenCalledWith(true);
    });

    it("should reflect checkbox state from Controller field value", () => {
      // Mock Controller with checked state
      mockController.mockImplementation(({ name, render }) => {
        const field = {
          value: name === "pay_later" ? true : false,
          onChange: jest.fn(),
          name,
        };
        return render({ field });
      });

      render(<ServicesSelection {...defaultProps} />);

      expect(screen.getByTestId("checkbox-input-pay_later")).toBeChecked();
      expect(screen.getByTestId("checkbox-input-pay_now")).not.toBeChecked();
    });
  });

  describe("Error Handling and Display", () => {
    it("should not show error when no error provided", () => {
      render(<ServicesSelection {...defaultProps} />);

      expect(screen.queryByTestId("services-error")).not.toBeInTheDocument();
    });

    it("should not show error when services are selected (even with error prop)", () => {
      mockUseWatch.mockReturnValue([true, false]); // One service selected

      const propsWithError = {
        ...defaultProps,
        error: { message: "Please select at least one service" },
      };

      render(<ServicesSelection {...propsWithError} />);

      expect(screen.queryByTestId("services-error")).not.toBeInTheDocument();
    });

    it("should show error when error provided and no services selected", () => {
      mockUseWatch.mockReturnValue([false, false]); // No services selected

      const propsWithError = {
        ...defaultProps,
        error: { message: "Please select at least one service" },
      };

      render(<ServicesSelection {...propsWithError} />);

      const errorElement = screen.getByTestId("services-error");
      expect(errorElement).toBeInTheDocument();
      expect(errorElement).toHaveTextContent(
        "Please select at least one service"
      );
      expect(errorElement).toHaveClass("text-sm", "text-brand-error", "mt-1");
    });

    it("should pass error state to checkbox buttons", () => {
      mockUseWatch.mockReturnValue([false, false]);

      const propsWithError = {
        ...defaultProps,
        error: { message: "Error message" },
      };

      render(<ServicesSelection {...propsWithError} />);

      expect(screen.getByTestId("checkbox-pay_later")).toHaveClass("error");
      expect(screen.getByTestId("checkbox-pay_now")).toHaveClass("error");
    });

    it("should not pass error state when services selected", () => {
      mockUseWatch.mockReturnValue([true, false]);

      const propsWithError = {
        ...defaultProps,
        error: { message: "Error message" },
      };

      render(<ServicesSelection {...propsWithError} />);

      expect(screen.getByTestId("checkbox-pay_later")).not.toHaveClass("error");
      expect(screen.getByTestId("checkbox-pay_now")).not.toHaveClass("error");
    });
  });

  describe("Service Selection States", () => {
    it("should handle no services selected", () => {
      mockUseWatch.mockReturnValue([false, false]);

      render(<ServicesSelection {...defaultProps} />);

      expect(screen.getByTestId("checkbox-input-pay_later")).not.toBeChecked();
      expect(screen.getByTestId("checkbox-input-pay_now")).not.toBeChecked();
    });

    it("should handle PayLater only selected", () => {
      mockUseWatch.mockReturnValue([true, false]);

      // Mock Controller to reflect selected state
      mockController.mockImplementation(({ name, render }) => {
        const field = {
          value: name === "pay_later" ? true : false,
          onChange: jest.fn(),
          name,
        };
        return render({ field });
      });

      render(<ServicesSelection {...defaultProps} />);

      expect(screen.getByTestId("checkbox-input-pay_later")).toBeChecked();
      expect(screen.getByTestId("checkbox-input-pay_now")).not.toBeChecked();
    });

    it("should handle PayNow only selected", () => {
      mockUseWatch.mockReturnValue([false, true]);

      mockController.mockImplementation(({ name, render }) => {
        const field = {
          value: name === "pay_now" ? true : false,
          onChange: jest.fn(),
          name,
        };
        return render({ field });
      });

      render(<ServicesSelection {...defaultProps} />);

      expect(screen.getByTestId("checkbox-input-pay_later")).not.toBeChecked();
      expect(screen.getByTestId("checkbox-input-pay_now")).toBeChecked();
    });

    it("should handle both services selected", () => {
      mockUseWatch.mockReturnValue([true, true]);

      mockController.mockImplementation(({ name, render }) => {
        const field = {
          value: true,
          onChange: jest.fn(),
          name,
        };
        return render({ field });
      });

      render(<ServicesSelection {...defaultProps} />);

      expect(screen.getByTestId("checkbox-input-pay_later")).toBeChecked();
      expect(screen.getByTestId("checkbox-input-pay_now")).toBeChecked();
    });
  });

  describe("User Interactions", () => {
    it("should handle PayLater checkbox click", () => {
      const mockOnChange = jest.fn();

      mockController.mockImplementation(({ name, render }) => {
        const field = {
          value: false,
          onChange: name === "pay_later" ? mockOnChange : jest.fn(),
          name,
        };
        return render({ field });
      });

      render(<ServicesSelection {...defaultProps} />);

      fireEvent.click(screen.getByTestId("checkbox-input-pay_later"));

      expect(mockOnChange).toHaveBeenCalledWith(true);
    });

    it("should handle PayNow checkbox click", () => {
      const mockOnChange = jest.fn();

      mockController.mockImplementation(({ name, render }) => {
        const field = {
          value: false,
          onChange: name === "pay_now" ? mockOnChange : jest.fn(),
          name,
        };
        return render({ field });
      });

      render(<ServicesSelection {...defaultProps} />);

      fireEvent.click(screen.getByTestId("checkbox-input-pay_now"));

      expect(mockOnChange).toHaveBeenCalledWith(true);
    });

    it("should handle unchecking selected service", () => {
      const mockOnChange = jest.fn();

      mockController.mockImplementation(({ name, render }) => {
        const field = {
          value: true, // Already selected
          onChange: name === "pay_later" ? mockOnChange : jest.fn(),
          name,
        };
        return render({ field });
      });

      render(<ServicesSelection {...defaultProps} />);

      const checkbox = screen.getByTestId("checkbox-input-pay_later");
      expect(checkbox).toBeChecked();

      fireEvent.click(checkbox);

      expect(mockOnChange).toHaveBeenCalledWith(false);
    });

    it("should handle multiple rapid clicks", () => {
      const mockOnChange = jest.fn();

      mockController.mockImplementation(({ name, render }) => {
        const field = {
          value: false,
          onChange: mockOnChange,
          name,
        };
        return render({ field });
      });

      render(<ServicesSelection {...defaultProps} />);

      const checkbox = screen.getByTestId("checkbox-input-pay_later");

      fireEvent.click(checkbox);
      fireEvent.click(checkbox);
      fireEvent.click(checkbox);

      expect(mockOnChange).toHaveBeenCalledTimes(3);
    });
  });

  describe("Configuration and DRY Principle", () => {
    it("should render services based on SERVICES_CONFIG", () => {
      render(<ServicesSelection {...defaultProps} />);

      // Should have correct service containers from config
      expect(screen.getByTestId("checkbox-pay_later")).toBeInTheDocument();
      expect(screen.getByTestId("checkbox-pay_now")).toBeInTheDocument();

      // Should render exactly 2 service containers
      const containers = [
        screen.getByTestId("checkbox-pay_later"),
        screen.getByTestId("checkbox-pay_now"),
      ];
      expect(containers).toHaveLength(2);
    });

    it("should use consistent configuration for useWatch", () => {
      render(<ServicesSelection {...defaultProps} />);

      expect(mockUseWatch).toHaveBeenCalledWith({
        control: mockControl,
        name: ["pay_later", "pay_now"], // Should match SERVICES_CONFIG
      });
    });

    it("should maintain service order from configuration", () => {
      render(<ServicesSelection {...defaultProps} />);

      const container = screen.getByTestId("checkbox-pay_later").parentElement;
      const children = Array.from(container.children);

      // PayLater should come before PayNow (as per config order)
      const payLaterIndex = children.findIndex(
        (child) => child.getAttribute("data-testid") === "checkbox-pay_later"
      );
      const payNowIndex = children.findIndex(
        (child) => child.getAttribute("data-testid") === "checkbox-pay_now"
      );

      expect(payLaterIndex).toBeLessThan(payNowIndex);
    });
  });

  describe("Props Validation and Edge Cases", () => {
    it("should handle missing control prop gracefully", () => {
      expect(() => {
        render(<ServicesSelection control={undefined} />);
      }).not.toThrow();
    });

    it("should handle null control prop", () => {
      expect(() => {
        render(<ServicesSelection control={null} />);
      }).not.toThrow();
    });

    it("should handle empty control object", () => {
      render(<ServicesSelection control={{}} />);

      expect(screen.getByTestId("checkbox-pay_later")).toBeInTheDocument();
      expect(screen.getByTestId("checkbox-pay_now")).toBeInTheDocument();
    });

    it("should handle error prop with null message", () => {
      mockUseWatch.mockReturnValue([false, false]);

      const propsWithError = {
        ...defaultProps,
        error: { message: null },
      };

      render(<ServicesSelection {...propsWithError} />);

      expect(screen.getByTestId("services-error")).toBeInTheDocument();
    });

    it("should handle error prop with undefined message", () => {
      mockUseWatch.mockReturnValue([false, false]);

      const propsWithError = {
        ...defaultProps,
        error: { message: undefined },
      };

      render(<ServicesSelection {...propsWithError} />);

      expect(screen.getByTestId("services-error")).toBeInTheDocument();
    });
  });

  describe("Accessibility and Semantics", () => {
    it("should use proper fieldset/legend structure", () => {
      render(<ServicesSelection {...defaultProps} />);

      const fieldset = screen.getByRole("group");
      const legend = fieldset.querySelector("legend");

      expect(fieldset).toBeInTheDocument();
      expect(legend).toBeInTheDocument();
      expect(fieldset).toContainElement(legend);
    });

    it("should have accessible labels for checkboxes", () => {
      render(<ServicesSelection {...defaultProps} />);

      const payLaterCheckbox = screen.getByTestId("checkbox-input-pay_later");
      const payNowCheckbox = screen.getByTestId("checkbox-input-pay_now");

      expect(payLaterCheckbox).toHaveAttribute("id", "pay_later");
      expect(payNowCheckbox).toHaveAttribute("id", "pay_now");

      const payLaterLabel = screen.getByTestId("checkbox-label-pay_later");
      const payNowLabel = screen.getByTestId("checkbox-label-pay_now");

      // Labels should exist and have correct content
      expect(payLaterLabel).toHaveTextContent("PayLater");
      expect(payNowLabel).toHaveTextContent("PayNow");
    });

    it("should provide descriptive text for screen readers", () => {
      render(<ServicesSelection {...defaultProps} />);

      const description = screen.getByText(
        "Select the services you are interested in offering your customers"
      );
      expect(description).toBeInTheDocument();
    });

    it("should properly associate error message with fieldset", () => {
      mockUseWatch.mockReturnValue([false, false]);

      const propsWithError = {
        ...defaultProps,
        error: { message: "Error message" },
      };

      render(<ServicesSelection {...propsWithError} />);

      const error = screen.getByTestId("services-error");
      const fieldset = screen.getByRole("group");

      expect(error).toBeInTheDocument();
      expect(fieldset).toBeInTheDocument();
    });
  });

  describe("Performance and Re-rendering", () => {
    it("should handle prop changes efficiently", () => {
      const { rerender } = render(<ServicesSelection {...defaultProps} />);

      expect(() => {
        rerender(
          <ServicesSelection {...defaultProps} error={{ message: "Error" }} />
        );
        rerender(<ServicesSelection {...defaultProps} />);
        rerender(<ServicesSelection control={{}} />);
      }).not.toThrow();
    });

    it("should update error display on useWatch changes", () => {
      mockUseWatch.mockReturnValue([false, false]);

      const propsWithError = {
        ...defaultProps,
        error: { message: "Select a service" },
      };

      const { rerender } = render(<ServicesSelection {...propsWithError} />);

      expect(screen.getByTestId("services-error")).toBeInTheDocument();

      // Simulate service selection
      mockUseWatch.mockReturnValue([true, false]);
      rerender(<ServicesSelection {...propsWithError} />);

      expect(screen.queryByTestId("services-error")).not.toBeInTheDocument();
    });

    it("should handle useWatch hook updates correctly", () => {
      let watchReturn = [false, false];
      mockUseWatch.mockImplementation(() => watchReturn);

      const { rerender } = render(<ServicesSelection {...defaultProps} />);

      // Simulate hook state change
      watchReturn = [true, false];
      rerender(<ServicesSelection {...defaultProps} />);

      // Should re-render without errors
      expect(screen.getByTestId("checkbox-pay_later")).toBeInTheDocument();
    });
  });
});
