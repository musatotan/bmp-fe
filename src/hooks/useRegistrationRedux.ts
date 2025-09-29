import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { useCreateSubmissionMutation } from "@/store/slices/submissions/submissionsApi";
import type { RegisterFormData } from "@/components/features";

interface ToastHandlers {
  showInfo: (title: string, description: string) => void;
  showSuccess: (title: string, description: string) => void;
  showError: (title: string, description: string) => void;
}

interface UseRegistrationReturn {
  register: (formData: RegisterFormData) => Promise<void>;
  isLoading: boolean;
}

export const useRegistrationRedux = (
  toastHandlers: ToastHandlers
): UseRegistrationReturn => {
  const router = useRouter();
  const { showInfo, showSuccess, showError } = toastHandlers;

  // RTK Query mutation hook
  const [createSubmission, { isLoading }] = useCreateSubmissionMutation();

  const register = useCallback(
    async (formData: RegisterFormData): Promise<void> => {
      try {
        showInfo(
          "Submitting...",
          "Please wait while we process your registration."
        );

        // UX delay for better perceived performance
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Use RTK Query mutation instead of direct API call
        await createSubmission(formData).unwrap();

        showSuccess(
          "Registration Successful!",
          `Welcome ${formData.company}! Redirecting to submissions page...`
        );

        // Redirect after success message
        setTimeout(() => router.push("/submissions"), 2000);
      } catch (error) {
        // RTK Query errors have a specific structure
        const errorMessage =
          error && typeof error === "object" && "data" in error
            ? (error.data as { error?: string })?.error || "Registration failed"
            : error instanceof Error
            ? error.message
            : "Please try again.";

        showError("Registration Failed", errorMessage);

        throw error;
      }
    },
    [router, showInfo, showSuccess, showError, createSubmission]
  );

  return {
    register,
    isLoading,
  };
};
