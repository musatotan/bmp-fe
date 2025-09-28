/**
 * Register Form Module
 *
 * Barrel export for the register form feature module.
 * This provides a clean interface for importing register form components and types.
 */

// Main component - directly export from the actual file
export { RegisterForm } from "./RegisterForm";

// Types
export type {
  RegisterFormData,
  RegisterFormProps,
  FormFieldConfig,
} from "./register-form.types";

// Schema and validation
export { registerSchema, defaultFormValues } from "./register-form.schema";

// Configuration (for external usage if needed)
export {
  ALL_REGISTER_FIELDS,
  REGISTER_INPUT_FIELDS,
  POSTCODE_FIELD_CONFIG,
} from "./register-form.config";

// Renderer (for advanced use cases)
export { RegisterFormRenderer } from "./RegisterFormRenderer";

// Form-specific components
export { ServicesSelection } from "./ServicesSelection";
