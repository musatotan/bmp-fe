import React from "react";
import clsx from "clsx";
import Image from "next/image";

// Logo size variants
export type LogoSize = "sm" | "md" | "lg" | "xl" | "full";

interface LogoProps {
  size?: LogoSize | number;
  className?: string;
  priority?: boolean;
}

// Logo size mapping (maintaining aspect ratio 111:28)
const logoSizes: Record<LogoSize, { width: number; height: number }> = {
  sm: { width: 84, height: 21 }, // 75% of original
  md: { width: 121, height: 30 }, // Original size
  lg: { width: 146, height: 37 }, // 150% of original
  xl: { width: 222, height: 56 }, // 200% of original
  full: { width: 0, height: 0 }, // Full width/height via CSS
};

export const Logo: React.FC<LogoProps & { size?: LogoSize | number }> = ({
  size = "md",
  className,
  priority = false,
  ...props
}) => {
  let width: number, height: number;

  if (typeof size === "number") {
    // Calculate width based on aspect ratio (111:28)
    height = size;
    width = Math.round((height * 111) / 28);
  } else if (size === "full") {
    return (
      <div
        className={clsx("relative", className)}
        data-testid="logo"
        {...props}
      >
        <Image
          src="/icons/logo.svg"
          alt="BMP Logo"
          fill
          priority={priority}
          className="object-contain"
        />
      </div>
    );
  } else {
    const dimensions = logoSizes[size];
    width = dimensions.width;
    height = dimensions.height;
  }

  return (
    <Image
      src="/icons/logo.svg"
      alt="BMP Logo"
      width={width}
      height={height}
      priority={priority}
      className={clsx("h-auto", className)}
      data-testid="logo"
      {...props}
    />
  );
};

export default Logo;
