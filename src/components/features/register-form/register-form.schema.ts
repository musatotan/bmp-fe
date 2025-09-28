import { z } from "zod";

/**
 * Register Form Validation Schema
 *
 * This schema defines the validation rules for the registration form
 * based on business requirements.
 */
export const registerSchema = z
  .object({
    // name: alphaNumericString, maxlength: 255
    name: z
      .string()
      .min(1, "Name is required")
      .max(255, "Name must be less than 255 characters")
      .regex(
        /^[a-zA-Z0-9\s]+$/,
        "Name can only contain letters, numbers and spaces"
      ),

    // company: string, maxlength: 255
    company: z
      .string()
      .min(1, "Company name is required")
      .max(255, "Company name must be less than 255 characters"),

    // mobile_phone: numericString, RegExp:/^0(\s*)(7)(\s*)(\d(\s*)){9}$/
    mobile_phone: z
      .string()
      .min(1, "Mobile phone number is required")
      .regex(
        /^0(\s*)(7)(\s*)(\d(\s*)){9}$/,
        "Please enter a valid UK mobile number (e.g., 07123456789)"
      ),

    // email_address: string, minLength: 5, maxlength:255, RegExp:email
    email_address: z
      .string()
      .min(5, "Email address must be at least 5 characters")
      .max(255, "Email address must be less than 255 characters")
      .email("Please enter a valid email address"),

    // postcode: alphaNumericString, maxlength:30
    postcode: z
      .string()
      .min(1, "Postcode is required")
      .max(30, "Postcode must be less than 30 characters")
      .regex(
        /^[a-zA-Z0-9\s]+$/,
        "Postcode can only contain letters, numbers and spaces"
      ),

    // pay_later and pay_now: boolean, at least one must be true
    pay_later: z.boolean(),
    pay_now: z.boolean(),
  })
  .superRefine((data, ctx) => {
    // Services validation: at least one must be selected
    if (!data.pay_later && !data.pay_now) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please select at least one service (Pay Later or Pay Now)",
        path: ["services"], // Custom path for services error
      });
    }
  });

// Type inference from Zod schema
export type RegisterFormData = z.infer<typeof registerSchema>;

// Default form values
export const defaultFormValues: RegisterFormData = {
  name: "",
  company: "",
  mobile_phone: "",
  email_address: "",
  postcode: "",
  pay_later: false,
  pay_now: false,
};
