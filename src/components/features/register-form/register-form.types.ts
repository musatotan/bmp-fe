import { LucideIcon } from "lucide-react";

// Import the RegisterFormData type
import type { RegisterFormData } from "./register-form.schema";

/**
 * Base interface for all form fields
 */
interface BaseFormFieldConfig {
  name: string;
  label: string;
  icon: LucideIcon;
  placeholder?: string;
  helperText?: string;
}

/**
 * Input field configuration
 */
interface InputFieldConfig extends BaseFormFieldConfig {
  fieldType?: "input";
  type: React.HTMLInputTypeAttribute;
}

/**
 * Select field configuration
 */
interface SelectFieldConfig extends BaseFormFieldConfig {
  fieldType: "select";
  options?: Array<{ value: string; label: string; disabled?: boolean }>;
  allowCustom?: boolean;
  customPlaceholder?: string;
}

/**
 * Services selection field configuration
 */
interface ServicesFieldConfig extends BaseFormFieldConfig {
  fieldType: "services";
}

/**
 * Union type for all field configurations
 */
export type FormFieldConfig =
  | InputFieldConfig
  | SelectFieldConfig
  | ServicesFieldConfig;

/**
 * Register Form Props Interface
 */
export interface RegisterFormProps {
  title?: string;
  subtitle?: string;
  onSubmit?: (data: RegisterFormData) => void | Promise<void>;
  loginUrl?: string;
  className?: string;
}

/**
 * Re-export schema types for convenience
 */
export type { RegisterFormData };
