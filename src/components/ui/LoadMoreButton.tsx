import React from "react";

interface LoadMoreButtonProps {
  onClick: () => void;
  loading?: boolean;
  disabled?: boolean;
  children?: React.ReactNode;
  className?: string;
}

/**
 * LoadMoreButton Component
 * SRP: Single responsibility - Handle load more functionality with loading state
 */
export const LoadMoreButton: React.FC<LoadMoreButtonProps> = ({
  onClick,
  loading = false,
  disabled = false,
  children = "Load More...",
  className = "",
}) => {
  const isDisabled = loading || disabled;

  return (
    <div className={`flex justify-center pt-6 ${className}`}>
      <button
        onClick={onClick}
        disabled={isDisabled}
        className="bg-brand-white text-brand-blue px-8 py-3 rounded-full font-medium hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2"
        data-testid="load-more-button"
      >
        {loading ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-brand-blue"></div>
            Loading...
          </>
        ) : (
          children
        )}
      </button>
    </div>
  );
};
