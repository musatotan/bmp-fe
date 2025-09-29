"use client";

import { RegisterForm } from "@/components/features";
import { Toast } from "@/components/ui";
import { useToast, useRegistration } from "@/hooks";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const { toast, isVisible, hideToast, showInfo, showSuccess, showError } =
    useToast();
  const { register } = useRegistration({
    showInfo,
    showSuccess,
    showError,
  });
  const { back } = useRouter();

  return (
    <>
      <div className="bg-brand-blue pt-40 pb-20 mx-auto">
        <div className="w-full mx-10 md:mx-auto max-w-fit lg:max-w-4xl space-y-10 transition-all duration-300 ease-in-out">
          <div className="flex flex-col text-brand-white gap-4">
            <ArrowLeft
              className="inline-block cursor-pointer"
              size={40}
              strokeWidth={1}
              onClick={back}
              data-testid="back-button"
            />
            <h3 className="text-3xl font-bold">Join Our Network</h3>
            <div className="font-light text-lg leading-8">
              <p>
                Offer <span className="font-bold">PayLater</span> to split
                servicing and repair work into monthly instalments -
                interest-free.
              </p>
              <p>
                Use <span className="font-bold">PayNow</span> to take secure
                payments online.
              </p>
            </div>
          </div>
          <RegisterForm onSubmit={register} />
        </div>
      </div>

      {/* Toast Notification */}
      {isVisible && toast && (
        <Toast
          variant={toast.variant}
          title={toast.title}
          description={toast.description}
          onClose={hideToast}
          duration={
            toast.variant === "success"
              ? 2000
              : toast.variant === "info"
              ? 0 // Don't auto-close info toasts
              : 4000
          }
          autoClose={toast.variant !== "info"} // Manual close for info toasts
        />
      )}
    </>
  );
}
