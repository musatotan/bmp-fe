import React from "react";
import { Input, Card, CardContent } from "@/components/ui";
import { Building2 } from "lucide-react";

interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
  isSearching?: boolean;
  placeholder?: string;
  className?: string;
}

/**
 * SearchBox Component
 * SRP: Single responsibility - Handle search input with loading indicator
 */
export const SearchBox: React.FC<SearchBoxProps> = ({
  value,
  onChange,
  isSearching = false,
  placeholder = "Start typing name, company, phone or email for search",
  className = "",
}) => {
  return (
    <Card className={className}>
      <CardContent>
        <Input
          hasIcon={true}
          labelIcon={Building2}
          label="Search Company"
          placeholder={placeholder}
          className="w-full"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          isLoading={isSearching}
          data-testid="search-input"
        />
      </CardContent>
    </Card>
  );
};
