import React from "react";
import { Card, CardContent } from "@/components/ui";

interface EmptyStateProps {
  isSearchResult?: boolean;
  searchTerm?: string;
  title?: string;
  description?: string;
  className?: string;
}

/**
 * EmptyState Component
 * SRP: Single responsibility - Display empty states with appropriate messaging
 */
export const EmptyState: React.FC<EmptyStateProps> = ({
  isSearchResult = false,
  searchTerm = "",
  title,
  description,
  className = "",
}) => {
  const defaultTitle = isSearchResult
    ? "No submissions found"
    : "No submissions found";
  const defaultDescription = isSearchResult
    ? `No submissions found for "${searchTerm}"`
    : "No submissions have been submitted yet.";

  return (
    <Card className={className} data-testid="empty-state">
      <CardContent className="text-center py-12">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {title || defaultTitle}
        </h3>
        <p className="text-gray-600 mb-4">
          {description || defaultDescription}
        </p>
      </CardContent>
    </Card>
  );
};
