import React from "react";
import clsx from "clsx";
import Image from "next/image";

// Logo size variants
export type LogoSize = "sm" | "md" | "lg" | "xl" | "full";

interface LogoProps {
  size?: LogoSize;
  className?: string;
  priority?: boolean;
}

// Logo size mapping (maintaining aspect ratio 111:28)
const logoSizes: Record<LogoSize, { width: number; height: number }> = {
  sm: { width: 84, height: 21 }, // 75% of original
  md: { width: 111, height: 28 }, // Original size
  lg: { width: 166, height: 42 }, // 150% of original
  xl: { width: 222, height: 56 }, // 200% of original
  full: { width: 0, height: 0 }, // Full width/height via CSS
};

export const Logo: React.FC<LogoProps> = ({
  size = "md",
  className,
  priority = false,
  ...props
}) => {
  const { width, height } = logoSizes[size];

  if (size === "full") {
    return (
      <div className={clsx("relative", className)} {...props}>
        <Image
          src="/icons/logo.svg"
          alt="BMP Logo"
          fill
          priority={priority}
          className="object-contain"
        />
      </div>
    );
  }

  return (
    <Image
      src="/icons/logo.svg"
      alt="BMP Logo"
      width={width}
      height={height}
      priority={priority}
      className={clsx("h-auto", className)}
      {...props}
    />
  );
};

export default Logo;
