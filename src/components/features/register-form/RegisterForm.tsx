"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cva } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
import Link from "next/link";

import { registerSchema, defaultFormValues } from "./register-form.schema";
import { RegisterFormProps, RegisterFormData } from "./register-form.types";
import { RegisterFormRenderer } from "./RegisterFormRenderer";
import { useAutoScroll } from "@/hooks/useAutoScroll";

// Form card variants
const formCardVariants = cva(
  "bg-white rounded-4xl shadow-2xl w-full px-12 py-16 space-y-8"
);

// Header variants
const headerVariants = cva("space-y-2");

/**
 * RegisterForm Component
 *
 * Main registration form component with clean separation of concerns:
 * - Form state management and validation
 * - Error handling and submission
 * - Layout and styling
 *
 * Render logic is delegated to RegisterFormRenderer for better maintainability.
 */
export const RegisterForm: React.FC<RegisterFormProps> = ({
  title = "Join our network",
  subtitle = "Free to join, no monthly fees",
  onSubmit,
  loginUrl = "#",
  className,
}) => {
  // Auto-scroll hook - will scroll to focused inputs with 300px offset
  const formRef = useAutoScroll<HTMLDivElement>({
    offset: 300,
    delay: 300,
    behavior: "smooth",
  });

  // React Hook Form setup with Zod validation
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: defaultFormValues,
    mode: "onBlur", // Validate on blur and submit events
    reValidateMode: "onBlur", // Re-validate on blur after first error
  });

  // Handle form submission
  const onFormSubmit = async (data: RegisterFormData) => {
    try {
      await onSubmit?.(data);
    } catch (error) {
      console.error("Registration error:", error);
      // Set server errors if needed
      setError("root", {
        type: "server",
        message: "Registration failed. Please try again.",
      });
    }
  };

  return (
    <div
      ref={formRef}
      className={twMerge(formCardVariants(), className)}
      data-testid="registration-form"
    >
      {/* Header */}
      <div className={headerVariants()}>
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-lg">{subtitle}</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-8">
        <RegisterFormRenderer
          register={register}
          control={control}
          errors={errors}
          isSubmitting={isSubmitting}
        />
      </form>

      {/* Login Link */}
      <div className="text-center text-lg">
        <span>Already registered? </span>
        <Link
          href={loginUrl}
          className="text-brand-green transition-colors"
          data-testid="login-link"
        >
          Login
        </Link>
      </div>
    </div>
  );
};
