"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogInIcon } from "lucide-react";
import { Button, Logo } from "../ui";

interface NavTab {
  label: string;
  href: string;
  isActive?: (pathname: string) => boolean;
}

interface NavHeaderProps {
  tabs?: NavTab[];
  logoText?: string;
  partnerLoginText?: string;
  partnerLoginHref?: string;
  registerText?: string;
  registerHref?: string;
  showPartnerLogin?: boolean;
  className?: string;
}

const defaultTabs: NavTab[] = [
  {
    label: "For business",
    href: "/", // Changed to root for this case study
    isActive: () => true, // Always active for this case study
  },
  {
    label: "For drivers",
    href: "#", // Changed to root for this case study
    isActive: () => false, // Always inactive for this case study
  },
];

function NavHeader({
  tabs = defaultTabs,
  logoText = "for business",
  partnerLoginText = "Partner Login",
  partnerLoginHref = "#",
  registerText = "Register",
  registerHref = "/register",
  showPartnerLogin = true,
  className = "",
}: NavHeaderProps) {
  const pathname = usePathname();
  return (
    <div
      className={`fixed top-0 left-0 right-0 flex flex-col w-full z-50 ${className}`}
    >
      <div className="absolute top-0 w-full h-16 bg-brand-black px-4 md:px-20 rounded-b-3xl flex items-center justify-between z-30">
        <div className="flex items-center gap-2 md:gap-4 text-brand-white h-full text-sm md:text-base">
          {tabs.map((tab, index) => {
            const isActive = tab.isActive ? tab.isActive(pathname) : false;
            const isLast = index === tabs.length - 1;

            return (
              <div
                key={tab.href}
                className={`relative flex items-center px-4 md:px-10 h-full ${
                  !isLast ? "border-r border-r-gray-400" : ""
                }`}
              >
                <Link
                  href={tab.href}
                  className="transition-all duration-300 ease-in-out cursor-pointer hover:text-brand-orange"
                >
                  {tab.label}
                </Link>
                {isActive && (
                  <div className="absolute w-[60%] h-3.5 rounded-md bg-brand-orange -bottom-2"></div>
                )}
              </div>
            );
          })}
        </div>
        {showPartnerLogin && (
          <Link href={partnerLoginHref}>
            <Button
              size={"sm"}
              className="bg-transparent text-brand-white border-2 border-brand-white/30 rounded-lg hidden md:flex transition-all duration-500 ease-in-out hover:bg-brand-white/10"
            >
              <span>{partnerLoginText}</span>
              <LogInIcon size={16} />
            </Button>
          </Link>
        )}
      </div>
      <div className="w-full h-32 bg-brand-orange rounded-b-3xl flex items-end justify-between px-6 md:px-20 pb-2 -mt-2 pt-5 z-20">
        <div className="flex gap-2 items-center ml-2 md:ml-10">
          <Link href="/">
            <Logo size="lg" />
          </Link>
          <span className="font-bold text-brand-black text-lg">{logoText}</span>
        </div>
        <Link href={registerHref}>
          <Button
            size="sm"
            className="rounded-md font-semibold text-base transition-all duration-500 ease-in-out hover:bg-brand-green/90"
          >
            {registerText}
          </Button>
        </Link>
      </div>
    </div>
  );
}

export { NavHeader };
