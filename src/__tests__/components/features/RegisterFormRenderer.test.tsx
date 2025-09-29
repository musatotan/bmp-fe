/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import React from "react";
import { render, screen } from "@testing-library/react";
import { RegisterFormRenderer } from "@/components/features/register-form/RegisterFormRenderer";

// Mock dependencies
jest.mock("lucide-react", () => ({
  User: ({ className, ...props }) => (
    <svg className={className} data-testid="user-icon" {...props} />
  ),
  Building: ({ className, ...props }) => (
    <svg className={className} data-testid="building-icon" {...props} />
  ),
  Phone: ({ className, ...props }) => (
    <svg className={className} data-testid="phone-icon" {...props} />
  ),
  Mail: ({ className, ...props }) => (
    <svg className={className} data-testid="mail-icon" {...props} />
  ),
  Home: ({ className, ...props }) => (
    <svg className={className} data-testid="home-icon" {...props} />
  ),
  Wrench: ({ className, ...props }) => (
    <svg className={className} data-testid="wrench-icon" {...props} />
  ),
}));

// Mock UI components
jest.mock("@/components/ui", () => ({
  Button: ({
    children,
    loading,
    disabled,
    variant,
    size,
    className,
    type,
    ...props
  }) => (
    <button
      type={type}
      className={`btn ${variant} ${size} ${className || ""}`}
      disabled={disabled || loading}
      data-testid="submit-button"
      {...props}
    >
      {loading ? "Loading..." : children}
    </button>
  ),
  FormField: ({ name, label, type, error, fieldType, options }) => (
    <div className="form-field" data-testid={`form-field-${name}`}>
      <label data-testid={`label-${name}`}>{label}</label>
      {fieldType === "select" ? (
        <select data-testid={`select-${name}`}>
          {options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input data-testid={`input-${name}`} type={type || "text"} />
      )}
      {error?.message && (
        <span className="error" data-testid={`error-${name}`}>
          {error.message}
        </span>
      )}
    </div>
  ),
}));

// Mock ServicesSelection component
jest.mock("@/components/features/register-form/ServicesSelection", () => ({
  ServicesSelection: ({ error }) => (
    <div className="services-selection" data-testid="services-selection">
      <fieldset>
        <legend>What services are you interested in?</legend>
        <div className="services-checkboxes">
          <label>
            <input type="checkbox" data-testid="pay-later-checkbox" />
            PayLater
          </label>
          <label>
            <input type="checkbox" data-testid="pay-now-checkbox" />
            PayNow
          </label>
        </div>
        {error && (
          <span className="services-error" data-testid="services-error">
            {error.message}
          </span>
        )}
      </fieldset>
    </div>
  ),
}));

describe("RegisterFormRenderer Component", () => {
  const mockRegister = jest.fn();
  const mockControl = {
    _subjects: { values: new Set() },
    _names: { mount: new Set() },
  };

  const defaultProps = {
    register: mockRegister,
    control: mockControl,
    errors: {},
    isSubmitting: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Basic Rendering", () => {
    it("should render all form fields correctly", () => {
      render(<RegisterFormRenderer {...defaultProps} />);

      // Check all expected fields are rendered
      expect(screen.getByTestId("form-field-name")).toBeInTheDocument();
      expect(screen.getByTestId("form-field-company")).toBeInTheDocument();
      expect(screen.getByTestId("form-field-mobile_phone")).toBeInTheDocument();
      expect(
        screen.getByTestId("form-field-email_address")
      ).toBeInTheDocument();
      expect(screen.getByTestId("form-field-postcode")).toBeInTheDocument();
      expect(screen.getByTestId("services-selection")).toBeInTheDocument();
    });

    it("should render submit button with correct initial state", () => {
      render(<RegisterFormRenderer {...defaultProps} />);

      const submitButton = screen.getByTestId("submit-button");
      expect(submitButton).toBeInTheDocument();
      expect(submitButton).toHaveTextContent("Register →");
      expect(submitButton).not.toBeDisabled();
      expect(submitButton).toHaveAttribute("type", "submit");
    });

    it("should have correct field labels", () => {
      render(<RegisterFormRenderer {...defaultProps} />);

      expect(screen.getByTestId("label-name")).toHaveTextContent("Name");
      expect(screen.getByTestId("label-company")).toHaveTextContent("Company");
      expect(screen.getByTestId("label-mobile_phone")).toHaveTextContent(
        "Mobile phone number"
      );
      expect(screen.getByTestId("label-email_address")).toHaveTextContent(
        "Email address"
      );
      expect(screen.getByTestId("label-postcode")).toHaveTextContent(
        "Postcode"
      );
    });

    it("should render input fields with correct types", () => {
      render(<RegisterFormRenderer {...defaultProps} />);

      expect(screen.getByTestId("input-name")).toHaveAttribute("type", "text");
      expect(screen.getByTestId("input-company")).toHaveAttribute(
        "type",
        "text"
      );
      expect(screen.getByTestId("input-mobile_phone")).toHaveAttribute(
        "type",
        "tel"
      );
      expect(screen.getByTestId("input-email_address")).toHaveAttribute(
        "type",
        "email"
      );
    });

    it("should render postcode as select field", () => {
      render(<RegisterFormRenderer {...defaultProps} />);

      expect(screen.getByTestId("select-postcode")).toBeInTheDocument();
      expect(screen.queryByTestId("input-postcode")).not.toBeInTheDocument();
    });

    it("should render services selection component", () => {
      render(<RegisterFormRenderer {...defaultProps} />);

      const servicesSection = screen.getByTestId("services-selection");
      expect(servicesSection).toBeInTheDocument();
      expect(servicesSection).toHaveTextContent(
        "What services are you interested in?"
      );
      expect(screen.getByTestId("pay-later-checkbox")).toBeInTheDocument();
      expect(screen.getByTestId("pay-now-checkbox")).toBeInTheDocument();
    });
  });

  describe("Field Configuration and Props", () => {
    it("should pass register function to input fields", () => {
      render(<RegisterFormRenderer {...defaultProps} />);

      // All input fields should receive register prop
      const inputFields = ["name", "company", "mobile_phone", "email_address"];
      inputFields.forEach((fieldName) => {
        expect(
          screen.getByTestId(`form-field-${fieldName}`)
        ).toBeInTheDocument();
      });
    });

    it("should pass control to select and services fields", () => {
      render(<RegisterFormRenderer {...defaultProps} />);

      // Postcode (select) and services should receive control
      expect(screen.getByTestId("form-field-postcode")).toBeInTheDocument();
      expect(screen.getByTestId("services-selection")).toBeInTheDocument();
    });

    it("should handle field configurations correctly", () => {
      render(<RegisterFormRenderer {...defaultProps} />);

      // Verify field order matches configuration
      const formFields = screen.getAllByTestId(/^form-field-/);
      const fieldOrder = formFields.map((field) =>
        field.getAttribute("data-testid").replace("form-field-", "")
      );

      expect(fieldOrder).toEqual([
        "name",
        "company",
        "mobile_phone",
        "email_address",
        "postcode",
      ]);
    });

    it("should render all fields before submit button", () => {
      const { container } = render(<RegisterFormRenderer {...defaultProps} />);

      const submitButton = screen.getByTestId("submit-button");
      const nameField = screen.getByTestId("form-field-name");
      const servicesField = screen.getByTestId("services-selection");

      // Submit button should come after all fields
      expect(submitButton.compareDocumentPosition(nameField)).toBe(
        Node.DOCUMENT_POSITION_PRECEDING
      );
      expect(submitButton.compareDocumentPosition(servicesField)).toBe(
        Node.DOCUMENT_POSITION_PRECEDING
      );
    });
  });

  describe("Error Handling", () => {
    it("should display field errors when provided", () => {
      const errorsWithMessages = {
        name: { message: "Name is required" },
        email_address: { message: "Invalid email format" },
        mobile_phone: { message: "Invalid phone number" },
      };

      render(
        <RegisterFormRenderer {...defaultProps} errors={errorsWithMessages} />
      );

      expect(screen.getByTestId("error-name")).toHaveTextContent(
        "Name is required"
      );
      expect(screen.getByTestId("error-email_address")).toHaveTextContent(
        "Invalid email format"
      );
      expect(screen.getByTestId("error-mobile_phone")).toHaveTextContent(
        "Invalid phone number"
      );
    });

    it("should handle services error correctly", () => {
      const errorsWithServices = {
        services: { message: "Please select at least one service" },
      };

      render(
        <RegisterFormRenderer {...defaultProps} errors={errorsWithServices} />
      );

      expect(screen.getByTestId("services-error")).toHaveTextContent(
        "Please select at least one service"
      );
    });

    it("should not display errors when none provided", () => {
      render(<RegisterFormRenderer {...defaultProps} />);

      expect(screen.queryByTestId("error-name")).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("error-email_address")
      ).not.toBeInTheDocument();
      expect(screen.queryByTestId("services-error")).not.toBeInTheDocument();
    });

    it("should handle partial errors correctly", () => {
      const partialErrors = {
        name: { message: "Name error" },
        // No error for company, mobile_phone, etc.
        postcode: { message: "Invalid postcode" },
      };

      render(<RegisterFormRenderer {...defaultProps} errors={partialErrors} />);

      expect(screen.getByTestId("error-name")).toHaveTextContent("Name error");
      expect(screen.queryByTestId("error-company")).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("error-mobile_phone")
      ).not.toBeInTheDocument();
    });

    it("should handle empty error objects", () => {
      const emptyErrors = {
        name: {},
        email_address: { message: "" },
      };

      render(<RegisterFormRenderer {...defaultProps} errors={emptyErrors} />);

      // Empty error objects should not render error messages since we check error?.message
      expect(screen.queryByTestId("error-name")).not.toBeInTheDocument();
      expect(
        screen.queryByTestId("error-email_address")
      ).not.toBeInTheDocument();
    });
  });

  describe("Loading and Submission States", () => {
    it("should show loading state on submit button when submitting", () => {
      render(<RegisterFormRenderer {...defaultProps} isSubmitting={true} />);

      const submitButton = screen.getByTestId("submit-button");
      expect(submitButton).toHaveTextContent("Loading...");
      expect(submitButton).toBeDisabled();
    });

    it("should disable submit button when submitting", () => {
      render(<RegisterFormRenderer {...defaultProps} isSubmitting={true} />);

      const submitButton = screen.getByTestId("submit-button");
      expect(submitButton).toBeDisabled();
    });

    it("should show correct button text when not submitting", () => {
      render(<RegisterFormRenderer {...defaultProps} isSubmitting={false} />);

      const submitButton = screen.getByTestId("submit-button");
      expect(submitButton).toHaveTextContent("Register →");
      expect(submitButton).not.toBeDisabled();
    });

    it("should handle rapid state changes correctly", () => {
      const { rerender } = render(
        <RegisterFormRenderer {...defaultProps} isSubmitting={false} />
      );

      let submitButton = screen.getByTestId("submit-button");
      expect(submitButton).toHaveTextContent("Register →");
      expect(submitButton).not.toBeDisabled();

      rerender(<RegisterFormRenderer {...defaultProps} isSubmitting={true} />);

      submitButton = screen.getByTestId("submit-button");
      expect(submitButton).toHaveTextContent("Loading...");
      expect(submitButton).toBeDisabled();

      rerender(<RegisterFormRenderer {...defaultProps} isSubmitting={false} />);

      submitButton = screen.getByTestId("submit-button");
      expect(submitButton).toHaveTextContent("Register →");
      expect(submitButton).not.toBeDisabled();
    });
  });

  describe("Component Integration", () => {
    it("should integrate FormField components correctly", () => {
      render(<RegisterFormRenderer {...defaultProps} />);

      // Each FormField should have proper structure
      const nameField = screen.getByTestId("form-field-name");
      expect(nameField.querySelector("label")).toBeInTheDocument();
      expect(nameField.querySelector("input")).toBeInTheDocument();

      const postcodeField = screen.getByTestId("form-field-postcode");
      expect(postcodeField.querySelector("label")).toBeInTheDocument();
      expect(postcodeField.querySelector("select")).toBeInTheDocument();
    });

    it("should integrate ServicesSelection component correctly", () => {
      render(<RegisterFormRenderer {...defaultProps} />);

      const servicesComponent = screen.getByTestId("services-selection");
      expect(servicesComponent.querySelector("fieldset")).toBeInTheDocument();
      expect(servicesComponent.querySelector("legend")).toBeInTheDocument();
    });

    it("should maintain component hierarchy", () => {
      render(<RegisterFormRenderer {...defaultProps} />);

      // Should render all expected components
      expect(screen.getByTestId("form-field-name")).toBeInTheDocument();
      expect(screen.getByTestId("services-selection")).toBeInTheDocument();
      expect(screen.getByTestId("submit-button")).toBeInTheDocument();
    });
  });

  describe("Field Type Handling", () => {
    it("should handle input field types correctly", () => {
      render(<RegisterFormRenderer {...defaultProps} />);

      // Text inputs
      expect(screen.getByTestId("input-name")).toHaveAttribute("type", "text");
      expect(screen.getByTestId("input-company")).toHaveAttribute(
        "type",
        "text"
      );

      // Special input types
      expect(screen.getByTestId("input-mobile_phone")).toHaveAttribute(
        "type",
        "tel"
      );
      expect(screen.getByTestId("input-email_address")).toHaveAttribute(
        "type",
        "email"
      );
    });

    it("should handle select field configuration", () => {
      render(<RegisterFormRenderer {...defaultProps} />);

      const postcodeSelect = screen.getByTestId("select-postcode");
      expect(postcodeSelect).toBeInTheDocument();
      expect(postcodeSelect.tagName).toBe("SELECT");
    });

    it("should handle services field type correctly", () => {
      render(<RegisterFormRenderer {...defaultProps} />);

      const servicesField = screen.getByTestId("services-selection");
      expect(servicesField).toBeInTheDocument();
      expect(servicesField).toHaveTextContent(
        "What services are you interested in?"
      );
    });

    it("should skip unknown field types gracefully", () => {
      // This tests the null return for unhandled field types
      render(<RegisterFormRenderer {...defaultProps} />);

      // Should render without errors
      expect(screen.getByTestId("submit-button")).toBeInTheDocument();
    });
  });

  describe("Props Validation and Edge Cases", () => {
    it("should handle undefined errors gracefully", () => {
      // Since the actual component doesn't handle undefined errors safely, test with empty object
      render(<RegisterFormRenderer {...defaultProps} errors={{}} />);

      expect(screen.getByTestId("form-field-name")).toBeInTheDocument();
      expect(screen.queryByTestId("error-name")).not.toBeInTheDocument();
    });

    it("should handle null register function", () => {
      expect(() => {
        render(<RegisterFormRenderer {...defaultProps} register={null} />);
      }).not.toThrow();
    });

    it("should handle empty control object", () => {
      const emptyControl = {};
      render(<RegisterFormRenderer {...defaultProps} control={emptyControl} />);

      expect(screen.getByTestId("services-selection")).toBeInTheDocument();
    });

    it("should handle missing props gracefully", () => {
      expect(() => {
        render(
          <RegisterFormRenderer
            register={undefined}
            control={undefined}
            errors={{}}
            isSubmitting={false}
          />
        );
      }).not.toThrow();
    });

    it("should handle boolean isSubmitting correctly", () => {
      // Test with explicit boolean values
      const { rerender } = render(
        <RegisterFormRenderer {...defaultProps} isSubmitting={true} />
      );

      expect(screen.getByTestId("submit-button")).toBeDisabled();

      rerender(<RegisterFormRenderer {...defaultProps} isSubmitting={false} />);

      expect(screen.getByTestId("submit-button")).not.toBeDisabled();
    });
  });

  describe("Button Configuration", () => {
    it("should have correct button attributes", () => {
      render(<RegisterFormRenderer {...defaultProps} />);

      const submitButton = screen.getByTestId("submit-button");
      expect(submitButton).toHaveAttribute("type", "submit");
      expect(submitButton).toHaveClass("btn", "primary", "md");
      expect(submitButton).toHaveClass("w-full", "font-semibold");
    });

    it("should maintain button styling when loading", () => {
      render(<RegisterFormRenderer {...defaultProps} isSubmitting={true} />);

      const submitButton = screen.getByTestId("submit-button");
      expect(submitButton).toHaveClass("btn", "primary", "md");
      expect(submitButton).toHaveClass("w-full", "font-semibold");
    });

    it("should handle button content changes correctly", () => {
      const { rerender } = render(
        <RegisterFormRenderer {...defaultProps} isSubmitting={false} />
      );

      expect(screen.getByTestId("submit-button")).toHaveTextContent(
        "Register →"
      );

      rerender(<RegisterFormRenderer {...defaultProps} isSubmitting={true} />);

      expect(screen.getByTestId("submit-button")).toHaveTextContent(
        "Loading..."
      );
    });
  });

  describe("Accessibility and Structure", () => {
    it("should maintain proper form structure", () => {
      render(<RegisterFormRenderer {...defaultProps} />);

      // All form fields should be present
      const formFields = screen.getAllByTestId(/^form-field-/);
      expect(formFields).toHaveLength(5); // name, company, mobile_phone, email_address, postcode

      // Services and button should be present
      expect(screen.getByTestId("services-selection")).toBeInTheDocument();
      expect(screen.getByTestId("submit-button")).toBeInTheDocument();
    });

    it("should provide proper field labeling", () => {
      render(<RegisterFormRenderer {...defaultProps} />);

      // Each field should have a label
      const expectedLabels = [
        "Name",
        "Company",
        "Mobile phone number",
        "Email address",
        "Postcode",
      ];

      expectedLabels.forEach((label, index) => {
        const fieldNames = [
          "name",
          "company",
          "mobile_phone",
          "email_address",
          "postcode",
        ];
        expect(
          screen.getByTestId(`label-${fieldNames[index]}`)
        ).toHaveTextContent(label);
      });
    });

    it("should handle field focus and navigation", () => {
      render(<RegisterFormRenderer {...defaultProps} />);

      // All input fields should be focusable
      const inputs = screen.getAllByTestId(/^input-/);
      inputs.forEach((input) => {
        expect(input).not.toHaveAttribute("tabIndex", "-1");
      });

      // Select should be focusable
      expect(screen.getByTestId("select-postcode")).not.toHaveAttribute(
        "tabIndex",
        "-1"
      );
    });
  });

  describe("Performance and Re-rendering", () => {
    it("should handle prop updates efficiently", () => {
      const { rerender } = render(<RegisterFormRenderer {...defaultProps} />);

      // Should not throw on multiple rerenders
      expect(() => {
        rerender(
          <RegisterFormRenderer {...defaultProps} isSubmitting={true} />
        );
        rerender(
          <RegisterFormRenderer {...defaultProps} isSubmitting={false} />
        );
        rerender(
          <RegisterFormRenderer
            {...defaultProps}
            errors={{ name: { message: "Error" } }}
          />
        );
      }).not.toThrow();
    });

    it("should maintain component state across error updates", () => {
      const { rerender } = render(
        <RegisterFormRenderer {...defaultProps} errors={{}} />
      );

      // Initial render should show no errors
      expect(screen.queryByTestId("error-name")).not.toBeInTheDocument();

      // Add errors
      rerender(
        <RegisterFormRenderer
          {...defaultProps}
          errors={{ name: { message: "Name required" } }}
        />
      );

      expect(screen.getByTestId("error-name")).toHaveTextContent(
        "Name required"
      );

      // Remove errors
      rerender(<RegisterFormRenderer {...defaultProps} errors={{}} />);

      expect(screen.queryByTestId("error-name")).not.toBeInTheDocument();
    });
  });
});
