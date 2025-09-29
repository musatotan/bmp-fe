import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardRow,
} from "@/components/ui";
import type { Submission } from "@/lib/api";

interface SubmissionCardProps {
  submission: Submission;
}

/**
 * SubmissionCard Component
 * SRP: Single responsibility - Render submission data in a card format
 */
export const SubmissionCard: React.FC<SubmissionCardProps> = ({
  submission,
}) => {
  return (
    <Card data-testid="submission-card">
      <CardHeader>
        <CardTitle data-testid="submission-name">{submission.name}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardRow
          label="Company"
          value={submission.company}
          data-testid="submission-company"
        />
        <CardRow label="Mobile phone number" value={submission.mobile_phone} />
        <CardRow
          label="Email address"
          value={submission.email_address}
          data-testid="submission-email"
        />
        <CardRow label="Postcode" value={submission.postcode} />
      </CardContent>
    </Card>
  );
};
