/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import { Mail, MapPin } from "lucide-react";
import { FormField } from "@/components/ui/FormField";

const mockOptions = [
  { value: "option1", label: "Option 1" },
  { value: "option2", label: "Option 2" },
  { value: "option3", label: "Option 3" },
];

// Test wrapper component for React Hook Form
const TestFormWrapper = ({ children, defaultValues = {} }) => {
  const methods = useForm({ defaultValues });
  return <form>{children({ ...methods })}</form>;
};

describe("FormField Component", () => {
  describe("Input Field Type", () => {
    it("should render input field by default", () => {
      render(
        <TestFormWrapper defaultValues={{ email: "" }}>
          {({ register }) => (
            <FormField
              name="email"
              label="Email Address"
              icon={Mail}
              placeholder="Enter your email"
              register={register}
            />
          )}
        </TestFormWrapper>
      );

      expect(screen.getByLabelText("Email Address")).toBeInTheDocument();
      expect(
        screen.getByPlaceholderText("Enter your email")
      ).toBeInTheDocument();
      expect(screen.getByRole("textbox")).toHaveAttribute("type", "text");
    });

    it("should render with specified input type", () => {
      render(
        <TestFormWrapper defaultValues={{ email: "" }}>
          {({ register }) => (
            <FormField
              name="email"
              label="Email Address"
              icon={Mail}
              placeholder="Enter your email"
              type="email"
              register={register}
            />
          )}
        </TestFormWrapper>
      );

      expect(screen.getByRole("textbox")).toHaveAttribute("type", "email");
    });

    it("should render with fieldType input explicitly", () => {
      render(
        <TestFormWrapper defaultValues={{ name: "" }}>
          {({ register }) => (
            <FormField
              fieldType="input"
              name="name"
              label="Full Name"
              icon={Mail}
              placeholder="Enter your name"
              register={register}
            />
          )}
        </TestFormWrapper>
      );

      expect(screen.getByLabelText("Full Name")).toBeInTheDocument();
      expect(
        screen.getByPlaceholderText("Enter your name")
      ).toBeInTheDocument();
    });

    it("should pass through register props to Input", () => {
      render(
        <TestFormWrapper defaultValues={{ name: "John Doe" }}>
          {({ register }) => (
            <FormField
              name="name"
              label="Full Name"
              icon={Mail}
              placeholder="Enter your name"
              register={register}
            />
          )}
        </TestFormWrapper>
      );

      const input = screen.getByRole("textbox");
      expect(input).toHaveValue("John Doe");
    });

    it("should display error message for input field", () => {
      const error = { type: "required", message: "Email is required" };

      render(
        <TestFormWrapper defaultValues={{ email: "" }}>
          {({ register }) => (
            <FormField
              name="email"
              label="Email Address"
              icon={Mail}
              placeholder="Enter your email"
              error={error}
              register={register}
            />
          )}
        </TestFormWrapper>
      );

      expect(screen.getByText("Email is required")).toBeInTheDocument();
    });

    it("should display helper text for input field", () => {
      render(
        <TestFormWrapper defaultValues={{ email: "" }}>
          {({ register }) => (
            <FormField
              name="email"
              label="Email Address"
              icon={Mail}
              placeholder="Enter your email"
              helperText="We'll never share your email"
              register={register}
            />
          )}
        </TestFormWrapper>
      );

      expect(
        screen.getByText("We'll never share your email")
      ).toBeInTheDocument();
    });
  });

  describe("Select Field Type", () => {
    it("should render select field when fieldType is select", () => {
      render(
        <TestFormWrapper defaultValues={{ location: "" }}>
          {({ control }) => (
            <FormField
              fieldType="select"
              name="location"
              label="Location"
              icon={MapPin}
              placeholder="Select location"
              control={control}
              options={mockOptions}
            />
          )}
        </TestFormWrapper>
      );

      expect(screen.getByText("Location")).toBeInTheDocument();
      expect(
        screen.getByPlaceholderText("Select location")
      ).toBeInTheDocument();
      expect(screen.getByRole("combobox")).toBeInTheDocument();
    });

    it("should pass options to Select component", async () => {
      const user = userEvent.setup();

      render(
        <TestFormWrapper defaultValues={{ location: "" }}>
          {({ control }) => (
            <FormField
              fieldType="select"
              name="location"
              label="Location"
              icon={MapPin}
              placeholder="Select location"
              control={control}
              options={mockOptions}
            />
          )}
        </TestFormWrapper>
      );

      const input = screen.getByRole("combobox");
      await user.type(input, "Option");

      expect(screen.getByText("Option 1")).toBeInTheDocument();
      expect(screen.getByText("Option 2")).toBeInTheDocument();
      expect(screen.getByText("Option 3")).toBeInTheDocument();
    });

    it("should display error message for select field", () => {
      const error = { type: "required", message: "Location is required" };

      render(
        <TestFormWrapper defaultValues={{ location: "" }}>
          {({ control }) => (
            <FormField
              fieldType="select"
              name="location"
              label="Location"
              icon={MapPin}
              placeholder="Select location"
              control={control}
              options={mockOptions}
              error={error}
            />
          )}
        </TestFormWrapper>
      );

      expect(screen.getByText("Location is required")).toBeInTheDocument();
      expect(screen.getByTestId("location-error")).toBeInTheDocument();
    });

    it("should pass allowCustom prop to Select", async () => {
      const user = userEvent.setup();

      render(
        <TestFormWrapper defaultValues={{ location: "" }}>
          {({ control }) => (
            <FormField
              fieldType="select"
              name="location"
              label="Location"
              icon={MapPin}
              placeholder="Select location"
              control={control}
              options={mockOptions}
              allowCustom={true}
            />
          )}
        </TestFormWrapper>
      );

      const input = screen.getByRole("combobox");
      await user.type(input, "Custom");

      expect(screen.getByText(/Add custom value:/)).toBeInTheDocument();
    });

    it("should pass customPlaceholder to Select", async () => {
      const user = userEvent.setup();

      render(
        <TestFormWrapper defaultValues={{ location: "" }}>
          {({ control }) => (
            <FormField
              fieldType="select"
              name="location"
              label="Location"
              icon={MapPin}
              placeholder="Select location"
              control={control}
              options={mockOptions}
              allowCustom={true}
              customPlaceholder="Add new location"
            />
          )}
        </TestFormWrapper>
      );

      const input = screen.getByRole("combobox");
      await user.type(input, "Custom");

      expect(screen.getByText(/Add new location:/)).toBeInTheDocument();
    });

    it("should handle default value for select field", () => {
      render(
        <TestFormWrapper defaultValues={{ location: "Option 1" }}>
          {({ control }) => (
            <FormField
              fieldType="select"
              name="location"
              label="Location"
              icon={MapPin}
              placeholder="Select location"
              control={control}
              options={mockOptions}
            />
          )}
        </TestFormWrapper>
      );

      const input = screen.getByRole("combobox");
      expect(input).toHaveValue("Option 1");
    });

    it("should not display error when no error is provided", () => {
      render(
        <TestFormWrapper defaultValues={{ location: "" }}>
          {({ control }) => (
            <FormField
              fieldType="select"
              name="location"
              label="Location"
              icon={MapPin}
              placeholder="Select location"
              control={control}
              options={mockOptions}
            />
          )}
        </TestFormWrapper>
      );

      expect(screen.queryByTestId("location-error")).not.toBeInTheDocument();
    });
  });

  describe("Label and Icon Integration", () => {
    it("should render label with icon for input field", () => {
      render(
        <TestFormWrapper defaultValues={{ email: "" }}>
          {({ register }) => (
            <FormField
              name="email"
              label="Email Address"
              icon={Mail}
              placeholder="Enter your email"
              register={register}
            />
          )}
        </TestFormWrapper>
      );

      const label = screen.getByText("Email Address");
      expect(label).toBeInTheDocument();

      // Icon should be rendered within the label structure
      const labelContainer = label.closest("label");
      expect(labelContainer).toBeInTheDocument();
    });

    it("should render label with icon for select field", () => {
      render(
        <TestFormWrapper defaultValues={{ location: "" }}>
          {({ control }) => (
            <FormField
              fieldType="select"
              name="location"
              label="Location"
              icon={MapPin}
              placeholder="Select location"
              control={control}
              options={mockOptions}
            />
          )}
        </TestFormWrapper>
      );

      const label = screen.getByText("Location");
      expect(label).toBeInTheDocument();

      // Icon should be rendered within the label structure
      const labelContainer = label.closest("label");
      expect(labelContainer).toBeInTheDocument();
    });

    it("should associate label with input field correctly", () => {
      render(
        <TestFormWrapper defaultValues={{ email: "" }}>
          {({ register }) => (
            <FormField
              name="email"
              label="Email Address"
              icon={Mail}
              placeholder="Enter your email"
              register={register}
            />
          )}
        </TestFormWrapper>
      );

      const input = screen.getByRole("textbox");
      const label = screen.getByText("Email Address").closest("label");

      expect(label).toHaveAttribute("for", input.getAttribute("id"));
    });

    it("should associate label with select field correctly", () => {
      render(
        <TestFormWrapper defaultValues={{ location: "" }}>
          {({ control }) => (
            <FormField
              fieldType="select"
              name="location"
              label="Location"
              icon={MapPin}
              placeholder="Select location"
              control={control}
              options={mockOptions}
            />
          )}
        </TestFormWrapper>
      );

      const select = screen.getByRole("combobox");
      const label = screen.getByText("Location").closest("label");

      expect(label).toHaveAttribute("for", "location");
    });
  });

  describe("Form Integration", () => {
    it("should update form state when input value changes", async () => {
      const user = userEvent.setup();
      let formData = {};

      const TestForm = () => {
        const { register, watch } = useForm({ defaultValues: { name: "" } });
        formData = watch();

        return (
          <FormField
            name="name"
            label="Full Name"
            icon={Mail}
            placeholder="Enter your name"
            register={register}
          />
        );
      };

      render(<TestForm />);

      const input = screen.getByRole("textbox");
      await user.type(input, "John Doe");

      expect(formData.name).toBe("John Doe");
    });

    it("should update form state when select value changes", async () => {
      const user = userEvent.setup();
      let formData = {};

      const TestForm = () => {
        const { control, watch } = useForm({ defaultValues: { location: "" } });
        formData = watch();

        return (
          <FormField
            fieldType="select"
            name="location"
            label="Location"
            icon={MapPin}
            placeholder="Select location"
            control={control}
            options={mockOptions}
          />
        );
      };

      render(<TestForm />);

      const input = screen.getByRole("combobox");
      await user.type(input, "Option 1");
      await user.click(screen.getByText("Option 1"));

      expect(formData.location).toBe("option1");
    });

    it("should handle form validation errors", () => {
      const TestForm = () => {
        const {
          register,
          formState: { errors },
        } = useForm({
          defaultValues: { email: "" },
          mode: "onChange",
        });

        return (
          <FormField
            name="email"
            label="Email Address"
            icon={Mail}
            placeholder="Enter your email"
            error={errors.email}
            register={register}
          />
        );
      };

      render(<TestForm />);

      // Component should render without errors when no validation errors
      expect(screen.getByLabelText("Email Address")).toBeInTheDocument();
    });
  });

  describe("Error State Handling", () => {
    it("should show error styling for input field", () => {
      const error = { type: "required", message: "Field is required" };

      render(
        <TestFormWrapper defaultValues={{ email: "" }}>
          {({ register }) => (
            <FormField
              name="email"
              label="Email Address"
              icon={Mail}
              placeholder="Enter your email"
              error={error}
              register={register}
            />
          )}
        </TestFormWrapper>
      );

      const input = screen.getByRole("textbox");
      expect(input).toHaveClass("border-red-500");
    });

    it("should show error styling for select field", () => {
      const error = { type: "required", message: "Field is required" };

      render(
        <TestFormWrapper defaultValues={{ location: "" }}>
          {({ control }) => (
            <FormField
              fieldType="select"
              name="location"
              label="Location"
              icon={MapPin}
              placeholder="Select location"
              control={control}
              options={mockOptions}
              error={error}
            />
          )}
        </TestFormWrapper>
      );

      const select = screen.getByRole("combobox");
      expect(select).toHaveClass("border-brand-error");
    });

    it("should display error message with correct test id for select", () => {
      const error = { type: "required", message: "Location is required" };

      render(
        <TestFormWrapper defaultValues={{ location: "" }}>
          {({ control }) => (
            <FormField
              fieldType="select"
              name="location"
              label="Location"
              icon={MapPin}
              placeholder="Select location"
              control={control}
              options={mockOptions}
              error={error}
            />
          )}
        </TestFormWrapper>
      );

      const errorElement = screen.getByTestId("location-error");
      expect(errorElement).toHaveTextContent("Location is required");
      expect(errorElement).toHaveClass("text-red-500");
    });
  });

  describe("Edge Cases and Type Safety", () => {
    it("should return null for unknown field types", () => {
      // This test would require TypeScript to be disabled or mocked
      // In practice, TypeScript prevents invalid fieldType values
      render(
        <TestFormWrapper defaultValues={{ test: "" }}>
          {({ register }) => (
            <FormField
              // @ts-expect-error Testing invalid field type
              fieldType="invalid"
              name="test"
              label="Test Field"
              icon={Mail}
              placeholder="Test"
              register={register}
            />
          )}
        </TestFormWrapper>
      );

      // Should render nothing or fallback gracefully
      expect(screen.queryByText("Test Field")).not.toBeInTheDocument();
    });

    it("should handle undefined error gracefully", () => {
      render(
        <TestFormWrapper defaultValues={{ email: "" }}>
          {({ register }) => (
            <FormField
              name="email"
              label="Email Address"
              icon={Mail}
              placeholder="Enter your email"
              error={undefined}
              register={register}
            />
          )}
        </TestFormWrapper>
      );

      expect(screen.getByLabelText("Email Address")).toBeInTheDocument();
      expect(screen.queryByText(/error/i)).not.toBeInTheDocument();
    });

    it("should handle empty options array for select", () => {
      render(
        <TestFormWrapper defaultValues={{ location: "" }}>
          {({ control }) => (
            <FormField
              fieldType="select"
              name="location"
              label="Location"
              icon={MapPin}
              placeholder="Select location"
              control={control}
              options={[]}
            />
          )}
        </TestFormWrapper>
      );

      expect(screen.getByRole("combobox")).toBeInTheDocument();
    });

    it("should handle missing helperText gracefully", () => {
      render(
        <TestFormWrapper defaultValues={{ email: "" }}>
          {({ register }) => (
            <FormField
              name="email"
              label="Email Address"
              icon={Mail}
              placeholder="Enter your email"
              register={register}
            />
          )}
        </TestFormWrapper>
      );

      expect(screen.getByLabelText("Email Address")).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should maintain accessibility for input fields", () => {
      render(
        <TestFormWrapper defaultValues={{ email: "" }}>
          {({ register }) => (
            <FormField
              name="email"
              label="Email Address"
              icon={Mail}
              placeholder="Enter your email"
              register={register}
            />
          )}
        </TestFormWrapper>
      );

      const input = screen.getByLabelText("Email Address");
      expect(input).toHaveAttribute("type", "text");
      expect(input).toHaveAttribute("placeholder", "Enter your email");
    });

    it("should maintain accessibility for select fields", () => {
      render(
        <TestFormWrapper defaultValues={{ location: "" }}>
          {({ control }) => (
            <FormField
              fieldType="select"
              name="location"
              label="Location"
              icon={MapPin}
              placeholder="Select location"
              control={control}
              options={mockOptions}
            />
          )}
        </TestFormWrapper>
      );

      const select = screen.getByRole("combobox");
      expect(select).toHaveAttribute("role", "combobox");
      expect(select).toHaveAttribute("placeholder", "Select location");
    });

    it("should associate error messages with form fields", () => {
      const error = { type: "required", message: "Location is required" };

      render(
        <TestFormWrapper defaultValues={{ location: "" }}>
          {({ control }) => (
            <FormField
              fieldType="select"
              name="location"
              label="Location"
              icon={MapPin}
              placeholder="Select location"
              control={control}
              options={mockOptions}
              error={error}
            />
          )}
        </TestFormWrapper>
      );

      const select = screen.getByRole("combobox");
      const errorElement = screen.getByTestId("location-error");

      expect(errorElement).toHaveTextContent("Location is required");
      expect(select).toHaveAttribute("aria-invalid", "true");
    });
  });
});
