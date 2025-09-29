import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
import { X, CheckCircle, AlertCircle, Info } from "lucide-react";

const toastVariants = cva(
  "fixed bottom-4 right-4 z-[9999] flex items-center gap-3 p-4 rounded-lg shadow-2xl border max-w-md transform transition-all duration-300 ease-in-out backdrop-blur-sm",
  {
    variants: {
      variant: {
        success:
          "bg-green-100 border-green-300 text-green-900 shadow-green-200/50",
        error: "bg-red-100 border-red-300 text-red-900 shadow-red-200/50",
        info: "bg-blue-100 border-blue-300 text-blue-900 shadow-blue-200/50",
        warning:
          "bg-yellow-100 border-yellow-300 text-yellow-900 shadow-yellow-200/50",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  }
);

const iconMap = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
  warning: AlertCircle,
};

interface ToastProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof toastVariants> {
  title?: string;
  description?: string;
  onClose?: () => void;
  autoClose?: boolean;
  duration?: number;
}

const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  (
    {
      className,
      variant = "info",
      title,
      description,
      onClose,
      autoClose = true,
      duration = 3000,
      ...props
    },
    ref
  ) => {
    const Icon = iconMap[variant || "info"];

    React.useEffect(() => {
      if (autoClose && onClose) {
        const timer = setTimeout(onClose, duration);
        return () => clearTimeout(timer);
      }
    }, [autoClose, duration, onClose]);

    return (
      <div
        ref={ref}
        className={twMerge(toastVariants({ variant }), className)}
        data-testid={`toast-${variant}`}
        {...props}
      >
        <Icon size={20} />
        <div className="flex-1">
          {title && <div className="font-semibold text-sm">{title}</div>}
          {description && (
            <div className="text-sm opacity-90">{description}</div>
          )}
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="opacity-60 hover:opacity-100 transition-opacity"
          >
            <X size={16} />
          </button>
        )}
      </div>
    );
  }
);

Toast.displayName = "Toast";

export { Toast, type ToastProps };
