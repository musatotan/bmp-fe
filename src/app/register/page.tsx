"use client";

import { RegisterForm, type RegisterFormData } from "@/components/features";
import { ArrowLeft } from "lucide-react";

export default function RegisterPage() {
  const handleRegistration = async (formData: RegisterFormData) => {
    try {
      // TODO: API integration for registration
      console.log("Registration data:", formData);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // For now, just log the data
      const selectedServices = [];
      if (formData.pay_later) selectedServices.push("PayLater");
      if (formData.pay_now) selectedServices.push("PayNow");

      alert(
        `Registration successful!\n\nName: ${formData.name}\nCompany: ${
          formData.company
        }\nMobile: ${formData.mobile_phone}\nEmail: ${
          formData.email_address
        }\nPostcode: ${formData.postcode}\nServices: ${selectedServices.join(
          ", "
        )}`
      );
    } catch (error) {
      console.error("Registration failed:", error);
      alert("Registration failed. Please try again.");
    }
  };

  return (
    <div className="bg-brand-blue pt-40 pb-20 mx-auto">
      <div className="w-full mx-10 md:mx-auto max-w-fit lg:max-w-4xl space-y-10 transition-all duration-300 ease-in-out">
        <div className="flex flex-col text-brand-white gap-4">
          <ArrowLeft className="inline-block" size={40} strokeWidth={1} />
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
        <RegisterForm onSubmit={handleRegistration} />
      </div>
    </div>
  );
}
