"use client";

import React from "react";
import {
  FieldError,
  UseFormRegister,
  Path,
  Control,
  Controller,
} from "react-hook-form";
import { LucideIcon } from "lucide-react";
import { Input } from "./Input";
import { Select, SelectProps } from "./Select";
import { Label } from "./Label";

// Base props shared by all field types
interface BaseFormFieldProps<
  TFieldValues extends Record<string, unknown> = Record<string, unknown>
> {
  name: Path<TFieldValues>;
  label: string;
  icon: LucideIcon;
  placeholder: string;
  error?: FieldError;
  helperText?: string;
}

// Input field props (uses register)
interface InputFormFieldProps<TFieldValues extends Record<string, unknown>>
  extends BaseFormFieldProps<TFieldValues> {
  fieldType?: "input";
  type?: React.HTMLInputTypeAttribute;
  register: UseFormRegister<TFieldValues>;
}

// Select field props (uses Controller)
interface SelectFormFieldProps<TFieldValues extends Record<string, unknown>>
  extends BaseFormFieldProps<TFieldValues> {
  fieldType: "select";
  control: Control<TFieldValues>;
  options: SelectProps["options"];
  allowCustom?: boolean;
  customPlaceholder?: string;
}

// Union type for all field types
type FormFieldProps<TFieldValues extends Record<string, unknown>> =
  | InputFormFieldProps<TFieldValues>
  | SelectFormFieldProps<TFieldValues>;

export const FormField = <
  TFieldValues extends Record<string, unknown> = Record<string, unknown>
>(
  props: FormFieldProps<TFieldValues>
) => {
  const { name, label, icon, placeholder, error, helperText } = props;

  // Input field rendering
  if (!props.fieldType || props.fieldType === "input") {
    const { type = "text", register } =
      props as InputFormFieldProps<TFieldValues>;
    return (
      <Input
        label={label}
        labelIcon={icon}
        type={type}
        placeholder={placeholder}
        error={error?.message}
        helperText={helperText}
        {...register(name)}
      />
    );
  }

  // Select field rendering
  if (props.fieldType === "select") {
    const { control, options, allowCustom, customPlaceholder } =
      props as SelectFormFieldProps<TFieldValues>;
    return (
      <div className="space-y-2">
        <Label htmlFor={name} icon={icon}>
          {label}
        </Label>
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <Select
              name={name}
              placeholder={placeholder}
              options={options}
              defaultValue={field.value as string}
              onChange={field.onChange}
              onInputChange={field.onChange}
              onBlur={field.onBlur}
              allowCustom={allowCustom}
              customPlaceholder={customPlaceholder}
              error={!!error}
            />
          )}
        />
        {error && (
          <div
            className="text-sm text-red-500 mt-1"
            data-testid={`${name}-error`}
          >
            {error.message}
          </div>
        )}
      </div>
    );
  }

  return null;
};
