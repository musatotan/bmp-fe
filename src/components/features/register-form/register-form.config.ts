"use client";

import { User, Building, Phone, Mail, Home, Wrench } from "lucide-react";
import { FormFieldConfig } from "./register-form.types";

/**
 * Register Form Field Configurations
 *
 * This file contains all field configurations for the registration form.
 * Centralized configuration makes it easy to maintain and modify form fields.
 */

// Regular input fields (excluding postcode)
export const REGISTER_INPUT_FIELDS: FormFieldConfig[] = [
  {
    name: "name",
    label: "Name",
    icon: User,
    type: "text",
    placeholder: "Enter your full name",
    fieldType: "input",
  },
  {
    name: "company",
    label: "Company",
    icon: Building,
    type: "text",
    placeholder: "Enter your company name",
    fieldType: "input",
  },
  {
    name: "mobile_phone",
    label: "Mobile phone number",
    icon: Phone,
    type: "tel",
    placeholder: "Enter your UK mobile number (e.g., 07123456789)",
    fieldType: "input",
  },
  {
    name: "email_address",
    label: "Email address",
    icon: Mail,
    type: "email",
    placeholder: "Enter your email address",
    fieldType: "input",
  },
];

// Postcode select field configuration
export const POSTCODE_FIELD_CONFIG: Extract<
  FormFieldConfig,
  { fieldType: "select" }
> = {
  name: "postcode",
  label: "Postcode",
  icon: Home,
  placeholder: "Start typing to match your address or enter manually",
  helperText:
    "Start typing your postcode to see suggestions, or enter manually if not listed",
  fieldType: "select",
  options: [
    { value: "SW1A 1AA", label: "SW1A 1AA - Buckingham Palace" },
    { value: "SW1A 2AA", label: "SW1A 2AA - Westminster" },
    { value: "EC1A 1BB", label: "EC1A 1BB - City of London" },
    { value: "W1A 0AX", label: "W1A 0AX - Oxford Street" },
    { value: "SE1 9GF", label: "SE1 9GF - London Bridge" },
    { value: "N1 9AG", label: "N1 9AG - Islington" },
    { value: "E1 6AN", label: "E1 6AN - Tower Hamlets" },
    { value: "WC2N 5DU", label: "WC2N 5DU - Covent Garden" },
  ],
  allowCustom: true,
  customPlaceholder: "Use custom postcode",
};

// Services field configuration
export const SERVICES_FIELD_CONFIG: Extract<
  FormFieldConfig,
  { fieldType: "services" }
> = {
  name: "services",
  label: "What services are you interested in?",
  icon: Wrench,
  fieldType: "services",
  placeholder: "Select services",
  helperText:
    "Select the services you are interested in offering your customers",
};

// All form fields combined - DRY principle
export const ALL_REGISTER_FIELDS: FormFieldConfig[] = [
  ...REGISTER_INPUT_FIELDS,
  POSTCODE_FIELD_CONFIG,
  SERVICES_FIELD_CONFIG,
];

// For backward compatibility
export const REGISTER_FORM_FIELDS = REGISTER_INPUT_FIELDS;
