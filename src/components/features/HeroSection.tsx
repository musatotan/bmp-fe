import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui";
import { MoveRight } from "lucide-react";

interface HeroSectionProps {
  backgroundImage?: string;
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  loginLink?: string;
  trustpilotSrc?: string;
  className?: string;
}

export const HeroSection = ({
  backgroundImage = "/images/hero.png",
  title = "BECOME A BUMPER APPROVED DEPENDABLE DEALERSHIP",
  subtitle = "Join our network of 3,000+ garages and dealerships who already offer Bumper to their customers.",
  ctaText = "Register your interest",
  ctaLink = "/register",
  loginLink = "/login",
  trustpilotSrc = "/images/trust_pilot.svg",
  className = "",
}: HeroSectionProps) => {
  return (
    <div
      className={`relative z-20 min-h-screen flex flex-col pt-40 pb-20 transition-all duration-300 ease-in-out ${className}`}
      style={{
        backgroundImage: `url("${backgroundImage}")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "top left",
        backgroundSize: "cover",
      }}
    >
      <div className="flex items-center px-10 md:px-20 pt-8">
        <Image
          src={trustpilotSrc}
          alt="Trustpilot Rating"
          width={200}
          height={40}
          className="h-10 w-auto"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-slate-900/60 -z-10"></div>

      {/* Main Hero Content */}
      <div className="flex-1 flex items-start justify-start px-10 md:px-20 pt-8">
        <div className="w-full">
          <h1 className="text-white font-black text-8xl lg:text-9xl leading-none mb-2 font-family-display tracking-wide transition-all duration-300 ease-in-out">
            {title}
          </h1>

          <div className="max-w-3xl xl:max-w-4xl">
            <p className="text-white text-2xl lg:text-3xl font-light mb-4 md:mb-6 leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-4 md:gap-6">
            <Link href={ctaLink} className="w-full md:w-auto">
              <Button
                size="lg"
                className="font-semibold px-6 md:px-8 py-3 md:py-4 rounded-full text-xl md:w-auto"
              >
                <span>{ctaText}</span>
                <MoveRight size={20} className="md:w-[30px] md:h-[30px]" />
              </Button>
            </Link>

            <div className="text-white text-xl">
              <span className="text-white/80">Already registered? </span>
              <Link
                href={loginLink}
                className="text-brand-green hover:text-brand-green/80 font-semibold transition-colors"
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
