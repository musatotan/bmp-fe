import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";

const cardVariants = cva(
  "w-full rounded-4xl bg-white shadow-sm border border-brand-black",
  {
    variants: {
      padding: {
        none: "p-0",
        sm: "p-4",
        md: "p-6",
        lg: "p-8",
      },
      shadow: {
        none: "shadow-none",
        sm: "shadow-sm",
        md: "shadow-md",
        lg: "shadow-lg",
      },
    },
    defaultVariants: {
      padding: "md",
      shadow: "sm",
    },
  }
);

interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, padding, shadow, ...props }, ref) => (
    <div
      ref={ref}
      className={twMerge(cardVariants({ padding, shadow }), className)}
      {...props}
    />
  )
);

Card.displayName = "Card";

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={twMerge("pb-4 border-b border-gray-100", className)}
    {...props}
  />
));

CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={twMerge("text-xl font-semibold text-gray-900", className)}
    {...props}
  />
));

CardTitle.displayName = "CardTitle";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={twMerge("pt-4", className)} {...props} />
));

CardContent.displayName = "CardContent";

const CardRow = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    label: string;
    value: string;
  }
>(({ className, label, value, ...props }, ref) => (
  <div
    ref={ref}
    className={twMerge(
      "flex justify-between items-center py-3 border-b border-gray-50 last:border-b-0",
      className
    )}
    {...props}
  >
    <span className="text-gray-600 font-medium">{label}</span>
    <span className="text-gray-900 text-right">{value}</span>
  </div>
));

CardRow.displayName = "CardRow";

export { Card, CardHeader, CardTitle, CardContent, CardRow };
