"use client";

import React from "react";
import { Control, FieldErrors, UseFormRegister } from "react-hook-form";
import { Button, FormField } from "@/components/ui";
import { ALL_REGISTER_FIELDS } from "./register-form.config";
import { FormFieldConfig, RegisterFormData } from "./register-form.types";
import { ServicesSelection } from "./ServicesSelection";

interface RegisterFormRendererProps {
  register: UseFormRegister<RegisterFormData>;
  control: Control<RegisterFormData>;
  errors: FieldErrors<RegisterFormData>;
  isSubmitting: boolean;
}

/**
 * RegisterFormRenderer
 *
 * Handles the rendering logic for the registration form.
 * Separated from main component for better maintainability.
 */
export const RegisterFormRenderer: React.FC<RegisterFormRendererProps> = ({
  register,
  control,
  errors,
  isSubmitting,
}) => {
  return (
    <>
      {/* All Form Fields - DRY Principle with Unified Configuration */}
      {ALL_REGISTER_FIELDS.map((fieldConfig: FormFieldConfig) => {
        const error = errors[fieldConfig.name as keyof RegisterFormData];

        // Shared props for all field types (DRY principle)
        const sharedProps = {
          name: fieldConfig.name as keyof RegisterFormData,
          label: fieldConfig.label,
          icon: fieldConfig.icon,
          placeholder: fieldConfig.placeholder || "",
          helperText: fieldConfig.helperText,
          error,
        };

        // Type-specific props
        if (!fieldConfig.fieldType || fieldConfig.fieldType === "input") {
          const inputConfig = fieldConfig as Extract<
            FormFieldConfig,
            { fieldType?: "input" }
          >;
          return (
            <FormField<RegisterFormData>
              key={fieldConfig.name}
              {...sharedProps}
              type={inputConfig.type}
              register={register}
            />
          );
        }

        if (fieldConfig.fieldType === "select") {
          const selectConfig = fieldConfig as Extract<
            FormFieldConfig,
            { fieldType: "select" }
          >;
          return (
            <FormField<RegisterFormData>
              key={fieldConfig.name}
              {...sharedProps}
              fieldType="select"
              control={control}
              options={selectConfig.options || []}
              allowCustom={selectConfig.allowCustom}
              customPlaceholder={selectConfig.customPlaceholder}
            />
          );
        }

        if (fieldConfig.fieldType === "services") {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const servicesError = (errors as any).services;
          return (
            <ServicesSelection
              key={fieldConfig.name}
              control={control}
              error={servicesError}
            />
          );
        }

        return null;
      })}

      {/* Register Button */}
      <Button
        type="submit"
        variant="primary"
        size="md"
        className="w-full font-semibold"
        loading={isSubmitting}
        disabled={isSubmitting}
        data-testid="submit-button"
      >
        {isSubmitting ? "Submitting..." : "Register →"}
      </Button>
    </>
  );
};
