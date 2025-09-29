/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { RegisterForm } from "@/components/features/register-form";
import { toastReducer } from "@/store/slices/toast";
import type { RegisterFormData } from "@/components/features/register-form";

// Mock the useAutoScroll hook
jest.mock("@/hooks/useAutoScroll", () => ({
  useAutoScroll: () => ({ current: null }),
}));

// Mock next/navigation
const mockPush = jest.fn();
jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

// Test store setup
const createTestStore = () => {
  return configureStore({
    reducer: {
      toast: toastReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: ["persist/PERSIST"],
        },
      }),
  });
};

// Test wrapper component
const TestWrapper = ({ children }: { children: React.ReactNode }) => {
  const store = createTestStore();
  return <Provider store={store}>{children}</Provider>;
};

describe("RegisterForm Component", () => {
  const mockOnSubmit = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  const renderRegisterForm = (props = {}) => {
    const defaultProps = {
      onSubmit: mockOnSubmit,
      ...props,
    };

    return render(
      <TestWrapper>
        <RegisterForm {...defaultProps} />
      </TestWrapper>
    );
  };

  describe("Form Rendering", () => {
    it("should render all form fields", () => {
      renderRegisterForm();

      // Check all required fields are present
      expect(screen.getByTestId("name-input")).toBeInTheDocument();
      expect(screen.getByTestId("company-input")).toBeInTheDocument();
      expect(screen.getByTestId("mobile_phone-input")).toBeInTheDocument();
      expect(screen.getByTestId("email_address-input")).toBeInTheDocument();
      expect(screen.getByTestId("postcode-input")).toBeInTheDocument();
      expect(screen.getByTestId("pay_later-checkbox")).toBeInTheDocument();
      expect(screen.getByTestId("pay_now-checkbox")).toBeInTheDocument();
      expect(screen.getByTestId("submit-button")).toBeInTheDocument();
    });

    it("should render with custom title and subtitle", () => {
      renderRegisterForm({
        title: "Custom Title",
        subtitle: "Custom Subtitle",
      });

      expect(screen.getByText("Custom Title")).toBeInTheDocument();
      expect(screen.getByText("Custom Subtitle")).toBeInTheDocument();
    });

    it("should render login link", () => {
      renderRegisterForm({ loginUrl: "/custom-login" });

      const loginLink = screen.getByTestId("login-link");
      expect(loginLink).toBeInTheDocument();
      expect(loginLink).toHaveAttribute("href", "/custom-login");
    });
  });

  describe("Form Validation", () => {
    it("should show required field errors when submitted empty", async () => {
      const user = userEvent.setup();
      renderRegisterForm();

      // Submit empty form
      await user.click(screen.getByTestId("submit-button"));

      // Check for validation errors
      await waitFor(() => {
        expect(screen.getByTestId("name-error")).toHaveTextContent(
          "Name is required"
        );
        expect(screen.getByTestId("company-error")).toHaveTextContent(
          "Company name is required"
        );
        expect(screen.getByTestId("mobile_phone-error")).toHaveTextContent(
          "Mobile phone number is required"
        );
        expect(screen.getByTestId("email_address-error")).toHaveTextContent(
          "Email address must be at least 5 characters"
        );
        expect(screen.getByTestId("postcode-error")).toHaveTextContent(
          "Postcode is required"
        );
      });

      // Ensure onSubmit was not called
      expect(mockOnSubmit).not.toHaveBeenCalled();
    });

    it("should validate email format", async () => {
      const user = userEvent.setup();
      renderRegisterForm();

      // Enter invalid email and blur
      await user.type(
        screen.getByTestId("email_address-input"),
        "invalid-email"
      );
      await user.tab(); // Blur the field

      await waitFor(() => {
        expect(screen.getByTestId("email_address-error")).toHaveTextContent(
          "Please enter a valid email address"
        );
      });
    });

    it("should validate UK mobile phone format", async () => {
      const user = userEvent.setup();
      renderRegisterForm();

      // Enter invalid mobile number
      await user.type(screen.getByTestId("mobile_phone-input"), "123456");
      await user.tab();

      await waitFor(() => {
        expect(screen.getByTestId("mobile_phone-error")).toHaveTextContent(
          "Please enter a valid UK mobile number"
        );
      });
    });

    it("should require at least one service selection", async () => {
      const user = userEvent.setup();
      renderRegisterForm();

      // Fill all fields except services
      await user.type(screen.getByTestId("name-input"), "John Doe");
      await user.type(screen.getByTestId("company-input"), "Test Company");
      await user.type(screen.getByTestId("mobile_phone-input"), "07123456789");
      await user.type(
        screen.getByTestId("email_address-input"),
        "john@test.com"
      );
      await user.type(screen.getByTestId("postcode-input"), "SW1A 1AA");

      // Submit without selecting services
      await user.click(screen.getByTestId("submit-button"));

      await waitFor(() => {
        expect(screen.getByTestId("services-error")).toHaveTextContent(
          "Please select at least one service"
        );
      });

      expect(mockOnSubmit).not.toHaveBeenCalled();
    });

    it("should clear validation errors when fields are corrected", async () => {
      const user = userEvent.setup();
      renderRegisterForm();

      // Trigger email validation error
      await user.type(screen.getByTestId("email_address-input"), "invalid");
      await user.tab();

      await waitFor(() => {
        expect(screen.getByTestId("email_address-error")).toBeInTheDocument();
      });

      // Fix the email
      await user.clear(screen.getByTestId("email_address-input"));
      await user.type(
        screen.getByTestId("email_address-input"),
        "valid@email.com"
      );
      await user.tab();

      await waitFor(() => {
        expect(
          screen.queryByTestId("email_address-error")
        ).not.toBeInTheDocument();
      });
    });
  });

  describe("Form Submission", () => {
    const validFormData: RegisterFormData = {
      name: "John Doe",
      company: "Test Company Ltd",
      mobile_phone: "07123456789",
      email_address: "john.doe@testcompany.com",
      postcode: "SW1A 1AA",
      pay_later: true,
      pay_now: false,
    };

    it("should submit valid form successfully", async () => {
      const user = userEvent.setup();
      mockOnSubmit.mockResolvedValue(undefined);

      renderRegisterForm();

      // Fill all fields with valid data
      await user.type(screen.getByTestId("name-input"), validFormData.name);
      await user.type(
        screen.getByTestId("company-input"),
        validFormData.company
      );
      await user.type(
        screen.getByTestId("mobile_phone-input"),
        validFormData.mobile_phone
      );
      await user.type(
        screen.getByTestId("email_address-input"),
        validFormData.email_address
      );
      await user.type(
        screen.getByTestId("postcode-input"),
        validFormData.postcode
      );
      await user.click(screen.getByTestId("pay_later-checkbox"));

      // Submit form
      await user.click(screen.getByTestId("submit-button"));

      await waitFor(() => {
        expect(mockOnSubmit).toHaveBeenCalledWith(validFormData);
      });
    });

    it("should handle submission with both services selected", async () => {
      const user = userEvent.setup();
      mockOnSubmit.mockResolvedValue(undefined);

      renderRegisterForm();

      // Fill form and select both services
      await user.type(screen.getByTestId("name-input"), validFormData.name);
      await user.type(
        screen.getByTestId("company-input"),
        validFormData.company
      );
      await user.type(
        screen.getByTestId("mobile_phone-input"),
        validFormData.mobile_phone
      );
      await user.type(
        screen.getByTestId("email_address-input"),
        validFormData.email_address
      );
      await user.type(
        screen.getByTestId("postcode-input"),
        validFormData.postcode
      );
      await user.click(screen.getByTestId("pay_later-checkbox"));
      await user.click(screen.getByTestId("pay_now-checkbox"));

      await user.click(screen.getByTestId("submit-button"));

      await waitFor(() => {
        expect(mockOnSubmit).toHaveBeenCalledWith({
          ...validFormData,
          pay_later: true,
          pay_now: true,
        });
      });
    });

    it("should show loading state during submission", async () => {
      const user = userEvent.setup();
      // Mock delayed submission
      mockOnSubmit.mockImplementation(
        () => new Promise((resolve) => setTimeout(resolve, 1000))
      );

      renderRegisterForm();

      // Fill valid form
      await user.type(screen.getByTestId("name-input"), validFormData.name);
      await user.type(
        screen.getByTestId("company-input"),
        validFormData.company
      );
      await user.type(
        screen.getByTestId("mobile_phone-input"),
        validFormData.mobile_phone
      );
      await user.type(
        screen.getByTestId("email_address-input"),
        validFormData.email_address
      );
      await user.type(
        screen.getByTestId("postcode-input"),
        validFormData.postcode
      );
      await user.click(screen.getByTestId("pay_later-checkbox"));

      // Submit and check loading state
      await user.click(screen.getByTestId("submit-button"));

      // Button should be disabled and show loading text
      expect(screen.getByTestId("submit-button")).toBeDisabled();
      expect(screen.getByTestId("submit-button")).toHaveTextContent(
        "Submitting..."
      );
    });

    it("should handle submission error", async () => {
      const user = userEvent.setup();
      mockOnSubmit.mockRejectedValue(new Error("Network error"));

      renderRegisterForm();

      // Fill and submit valid form
      await user.type(screen.getByTestId("name-input"), validFormData.name);
      await user.type(
        screen.getByTestId("company-input"),
        validFormData.company
      );
      await user.type(
        screen.getByTestId("mobile_phone-input"),
        validFormData.mobile_phone
      );
      await user.type(
        screen.getByTestId("email_address-input"),
        validFormData.email_address
      );
      await user.type(
        screen.getByTestId("postcode-input"),
        validFormData.postcode
      );
      await user.click(screen.getByTestId("pay_later-checkbox"));

      await user.click(screen.getByTestId("submit-button"));

      // Should show error state (implementation dependent)
      await waitFor(() => {
        expect(screen.getByTestId("submit-button")).not.toBeDisabled();
      });
    });
  });

  describe("Services Selection Component", () => {
    it("should toggle service checkboxes correctly", async () => {
      const user = userEvent.setup();
      renderRegisterForm();

      const payLaterCheckbox = screen.getByTestId("pay_later-checkbox");
      const payNowCheckbox = screen.getByTestId("pay_now-checkbox");

      // Initially unchecked
      expect(payLaterCheckbox).not.toBeChecked();
      expect(payNowCheckbox).not.toBeChecked();

      // Click PayLater
      await user.click(payLaterCheckbox);
      expect(payLaterCheckbox).toBeChecked();
      expect(payNowCheckbox).not.toBeChecked();

      // Click PayNow
      await user.click(payNowCheckbox);
      expect(payLaterCheckbox).toBeChecked();
      expect(payNowCheckbox).toBeChecked();

      // Uncheck PayLater
      await user.click(payLaterCheckbox);
      expect(payLaterCheckbox).not.toBeChecked();
      expect(payNowCheckbox).toBeChecked();
    });

    it("should show services error when none selected", async () => {
      const user = userEvent.setup();
      renderRegisterForm();

      // Fill all other fields
      await user.type(screen.getByTestId("name-input"), "John Doe");
      await user.type(screen.getByTestId("company-input"), "Test Company");
      await user.type(screen.getByTestId("mobile_phone-input"), "07123456789");
      await user.type(
        screen.getByTestId("email_address-input"),
        "john@test.com"
      );
      await user.type(screen.getByTestId("postcode-input"), "SW1A 1AA");

      // Submit without selecting services
      await user.click(screen.getByTestId("submit-button"));

      await waitFor(() => {
        expect(screen.getByTestId("services-error")).toHaveTextContent(
          "Please select at least one service"
        );
      });
    });
  });

  describe("Accessibility", () => {
    it("should have proper ARIA labels and associations", () => {
      renderRegisterForm();

      // Check form fields have proper labels
      const nameInput = screen.getByTestId("name-input");
      const nameLabel = screen.getByText("Name");

      expect(nameInput).toHaveAttribute("aria-describedby");
      expect(nameLabel).toBeInTheDocument();

      // Check services have proper fieldset/legend structure
      const servicesFieldset = screen.getByRole("group", { name: /services/i });
      expect(servicesFieldset).toBeInTheDocument();
    });

    it("should be keyboard navigable", async () => {
      const user = userEvent.setup();
      renderRegisterForm();

      // Tab through all form elements
      await user.tab();
      expect(screen.getByTestId("name-input")).toHaveFocus();

      await user.tab();
      expect(screen.getByTestId("company-input")).toHaveFocus();

      await user.tab();
      expect(screen.getByTestId("mobile_phone-input")).toHaveFocus();

      // Continue tabbing through rest of form
      await user.tab(); // email
      await user.tab(); // postcode
      await user.tab(); // pay_later
      await user.tab(); // pay_now
      await user.tab(); // submit button

      expect(screen.getByTestId("submit-button")).toHaveFocus();
    });
  });
});
