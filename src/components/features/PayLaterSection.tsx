"use client";

import Link from "next/link";
import { Button, Logo } from "@/components/ui";
import Image from "next/image";

interface ProcessStep {
  number: number;
  title: string;
  description: string;
}

interface PayLaterSectionProps {
  title?: string;
  description?: string;
  headlines?: string[];
  processSteps?: ProcessStep[];
  ctaText?: string;
  ctaHref?: string;
  mobileImageSrc?: string;
  desktopImageSrc?: string;
  className?: string;
}

const NumberItem = ({ number, title, description }: ProcessStep) => {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 w-8 h-8 bg-brand-orange text-brand-black rounded-full flex items-center justify-center font-bold border border-brand-black">
        {number}
      </div>
      <div className="text-lg">
        <h3 className="font-bold mb-1">{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
};

const defaultProcessSteps: ProcessStep[] = [
  {
    number: 1,
    title: "FIX IT",
    description:
      "Your customers bring their vehicle to you. You repair and service the car. Everything just like it works right now.",
  },
  {
    number: 2,
    title: "SPLIT IT",
    description:
      "When the customer gets their bill or quote, your customer chooses the option to 'PayLater' and in just a few clicks they've been approved and have paid.",
  },
  {
    number: 3,
    title: "SORTED",
    description:
      "You and your customer part ways happy. You're paid upfront, directly from Bumper, the customer repays Bumper over their chosen payment plan.",
  },
];

const defaultHeadlines = [
  "No risk to your business.",
  "No worries for your customers.",
];

export const PayLaterSection = ({
  title = "PAYLATER",
  description = "Give customers more flexibility at checkout, online and in store. Let them spread the cost with interest-free monthly payments.",
  headlines = defaultHeadlines,
  processSteps = defaultProcessSteps,
  ctaText = "Register your interest →",
  ctaHref = "/register",
  mobileImageSrc = "/images/mobile_app.png",
  desktopImageSrc = "/images/mobile_app.png",
  className = "",
}: PayLaterSectionProps) => {
  return (
    <div
      className={`grid grid-cols-12 gap-8 px-6 md:px-8 lg:px-20 py-10 md:py-20 bg-white ${className}`}
    >
      <div className="col-span-12 md:col-span-7 space-y-6">
        {/* Header */}
        <div className="space-y-1">
          <Logo size={18} />
          <h1 className="font-family-display text-5xl md:text-6xl lg:text-7xl font-bold">
            {title}
          </h1>
        </div>

        {/* Mobile Image - Only on Mobile */}
        <div className="md:hidden flex justify-center py-4">
          <Image
            src={mobileImageSrc}
            alt="PayLater Mobile App"
            width={300}
            height={400}
            className="w-full max-w-xs min-w-[320px] h-auto object-contain"
          />
        </div>

        {/* Description */}
        <p className="text-xl leading-relaxed max-w-xl">{description}</p>

        {/* Orange Headlines */}
        <div className="space-y-1">
          {headlines.map((headline, index) => (
            <h2
              key={index}
              className="text-3xl md:text-4xl font-bold text-brand-orange leading-tight"
            >
              {headline}
            </h2>
          ))}
        </div>

        {/* Process Steps */}
        <div className="space-y-8 mt-8">
          <p className="text-lg font-bold text-gray-800">
            It&apos;s as simple as:
          </p>

          <div className="space-y-4">
            {processSteps.map((step) => (
              <NumberItem
                key={step.number}
                number={step.number}
                title={step.title}
                description={step.description}
              />
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="pt-6">
          <Link href={ctaHref}>
            <Button
              size="lg"
              className="font-semibold px-8 py-4 rounded-full text-lg"
            >
              {ctaText}
            </Button>
          </Link>
        </div>
      </div>

      <div className="hidden md:flex md:col-span-5 justify-center items-center">
        <Image
          src={desktopImageSrc}
          alt="PayLater Desktop App"
          width={400}
          height={600}
          className="w-full max-w-sm min-w-[300px] h-auto object-contain"
        />
      </div>
    </div>
  );
};
