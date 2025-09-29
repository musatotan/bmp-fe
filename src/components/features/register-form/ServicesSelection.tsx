"use client";

import React from "react";
import { Controller, Control, useWatch } from "react-hook-form";
import { Wrench } from "lucide-react";
import { Label, CheckboxButton } from "@/components/ui";
import type { RegisterFormData } from "./register-form.types";

// Services configuration - DRY principle
const SERVICES_CONFIG = [
  { name: "pay_later" as const, label: "PayLater" },
  { name: "pay_now" as const, label: "PayNow" },
] as const;

interface ServicesSelectionProps {
  control: Control<RegisterFormData>;
  error?: { message?: string };
}

/**
 * ServicesSelection Component
 *
 * Form-specific component for selecting PayLater and PayNow services.
 * Uses configuration-driven approach (DRY principle) to avoid code duplication.
 * Provides real-time validation feedback and smooth UX interaction.
 *
 * Features:
 * - Configuration-driven service rendering
 * - Dynamic error state management
 * - Real-time validation feedback
 * - Consistent checkbox behavior
 */
export const ServicesSelection: React.FC<ServicesSelectionProps> = ({
  control,
  error,
}) => {
  // Watch all services - DRY approach
  const serviceValues = useWatch({
    control,
    name: SERVICES_CONFIG.map((service) => service.name),
  });

  // Show error state only if there's an error AND no services selected
  const hasAnyServiceSelected = serviceValues?.some(Boolean) ?? false;
  const shouldShowError = error && !hasAnyServiceSelected;
  return (
    <fieldset className="space-y-3">
      <legend className="space-y-1">
        <Label
          htmlFor="services"
          className="flex items-center gap-2"
          icon={Wrench}
        >
          What services are you interested in?
        </Label>
        <p className="text-sm text-gray-600">
          Select the services you are interested in offering your customers
        </p>
      </legend>

      <div className="flex gap-4">
        {SERVICES_CONFIG.map(({ name, label }) => (
          <Controller
            key={name}
            name={name}
            control={control}
            render={({ field }) => (
              <CheckboxButton
                name={name}
                label={label}
                checked={Boolean(field.value)}
                onCheckedChange={field.onChange}
                error={shouldShowError}
              />
            )}
          />
        ))}
      </div>

      {/* Services validation error */}
      {shouldShowError && (
        <p
          className="text-sm text-brand-error mt-1"
          data-testid="services-error"
        >
          {error.message}
        </p>
      )}
    </fieldset>
  );
};
