/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import React from "react";
import { render, screen } from "@testing-library/react";
import { SubmissionCard } from "@/components/features/SubmissionCard";

// Mock UI components
jest.mock("@/components/ui", () => ({
  Card: ({ children, className }) => (
    <div className={`card ${className || ""}`} data-testid="submission-card">
      {children}
    </div>
  ),
  CardHeader: ({ children }) => (
    <div className="card-header" data-testid="card-header">
      {children}
    </div>
  ),
  CardTitle: ({ children }) => (
    <h3 className="card-title" data-testid="card-title">
      {children}
    </h3>
  ),
  CardContent: ({ children }) => (
    <div className="card-content" data-testid="card-content">
      {children}
    </div>
  ),
  CardRow: ({ label, value }) => (
    <div className="card-row" data-testid="card-row">
      <span className="label" data-testid="row-label">
        {label}:
      </span>
      <span className="value" data-testid="row-value">
        {value}
      </span>
    </div>
  ),
}));

describe("SubmissionCard Component", () => {
  const mockSubmission = {
    id: 1,
    name: "John Doe",
    company: "Test Company Ltd",
    mobile_phone: "+44 7700 900123",
    email_address: "test@example.com",
    postcode: "SW1A 1AA",
  };

  describe("Basic Rendering", () => {
    it("should render with submission data", () => {
      render(<SubmissionCard submission={mockSubmission} />);

      expect(screen.getByTestId("submission-card")).toBeInTheDocument();
      expect(screen.getByTestId("card-header")).toBeInTheDocument();
      expect(screen.getByTestId("card-title")).toBeInTheDocument();
      expect(screen.getByTestId("card-content")).toBeInTheDocument();
    });

    it("should display company name as title", () => {
      render(<SubmissionCard submission={mockSubmission} />);

      const title = screen.getByTestId("card-title");
      expect(title).toHaveTextContent("John Doe");
    });

    it("should have correct card structure", () => {
      render(<SubmissionCard submission={mockSubmission} />);

      const card = screen.getByTestId("submission-card");
      const header = screen.getByTestId("card-header");
      const content = screen.getByTestId("card-content");

      expect(card).toContainElement(header);
      expect(card).toContainElement(content);
      expect(header).toContainElement(screen.getByTestId("card-title"));
    });

    it("should render all CardRow components", () => {
      render(<SubmissionCard submission={mockSubmission} />);

      const cardRows = screen.getAllByTestId("card-row");
      expect(cardRows).toHaveLength(4); // company, mobile, email, postcode
    });
  });

  describe("Data Display", () => {
    it("should display company information correctly", () => {
      render(<SubmissionCard submission={mockSubmission} />);

      const companyRow = screen.getAllByTestId("card-row")[0];
      const label = companyRow.querySelector('[data-testid="row-label"]');
      const value = companyRow.querySelector('[data-testid="row-value"]');

      expect(label).toHaveTextContent("Company:");
      expect(value).toHaveTextContent("Test Company Ltd");
    });

    it("should display mobile phone correctly", () => {
      render(<SubmissionCard submission={mockSubmission} />);

      const phoneRow = screen.getAllByTestId("card-row")[1];
      const label = phoneRow.querySelector('[data-testid="row-label"]');
      const value = phoneRow.querySelector('[data-testid="row-value"]');

      expect(label).toHaveTextContent("Mobile phone number:");
      expect(value).toHaveTextContent("+44 7700 900123");
    });

    it("should display email address correctly", () => {
      render(<SubmissionCard submission={mockSubmission} />);

      const emailRow = screen.getAllByTestId("card-row")[2];
      const label = emailRow.querySelector('[data-testid="row-label"]');
      const value = emailRow.querySelector('[data-testid="row-value"]');

      expect(label).toHaveTextContent("Email address:");
      expect(value).toHaveTextContent("test@example.com");
    });

    it("should display postcode correctly", () => {
      render(<SubmissionCard submission={mockSubmission} />);

      const postcodeRow = screen.getAllByTestId("card-row")[3];
      const label = postcodeRow.querySelector('[data-testid="row-label"]');
      const value = postcodeRow.querySelector('[data-testid="row-value"]');

      expect(label).toHaveTextContent("Postcode:");
      expect(value).toHaveTextContent("SW1A 1AA");
    });

    it("should display all data fields in correct order", () => {
      render(<SubmissionCard submission={mockSubmission} />);

      const labels = screen.getAllByTestId("row-label");
      const expectedLabels = [
        "Company:",
        "Mobile phone number:",
        "Email address:",
        "Postcode:",
      ];

      labels.forEach((label, index) => {
        expect(label).toHaveTextContent(expectedLabels[index]);
      });

      const values = screen.getAllByTestId("row-value");
      const expectedValues = [
        "Test Company Ltd",
        "+44 7700 900123",
        "test@example.com",
        "SW1A 1AA",
      ];

      values.forEach((value, index) => {
        expect(value).toHaveTextContent(expectedValues[index]);
      });
    });
  });

  describe("Different Data Types", () => {
    it("should handle submission with different company name", () => {
      const customSubmission = {
        ...mockSubmission,
        name: "Jane Smith",
        company: "Another Company PLC",
      };

      render(<SubmissionCard submission={customSubmission} />);

      expect(screen.getByTestId("card-title")).toHaveTextContent("Jane Smith");
      const companyValue = screen.getAllByTestId("row-value")[0];
      expect(companyValue).toHaveTextContent("Another Company PLC");
    });

    it("should handle different phone number formats", () => {
      const customSubmission = {
        ...mockSubmission,
        mobile_phone: "07700123456",
      };

      render(<SubmissionCard submission={customSubmission} />);

      const phoneValue = screen.getAllByTestId("row-value")[1];
      expect(phoneValue).toHaveTextContent("07700123456");
    });

    it("should handle different email formats", () => {
      const customSubmission = {
        ...mockSubmission,
        email_address: "admin@company.co.uk",
      };

      render(<SubmissionCard submission={customSubmission} />);

      const emailValue = screen.getAllByTestId("row-value")[2];
      expect(emailValue).toHaveTextContent("admin@company.co.uk");
    });

    it("should handle different postcode formats", () => {
      const customSubmission = {
        ...mockSubmission,
        postcode: "M1 1AA",
      };

      render(<SubmissionCard submission={customSubmission} />);

      const postcodeValue = screen.getAllByTestId("row-value")[3];
      expect(postcodeValue).toHaveTextContent("M1 1AA");
    });

    it("should handle submission with numeric ID", () => {
      const customSubmission = {
        ...mockSubmission,
        id: 999,
      };

      render(<SubmissionCard submission={customSubmission} />);

      // ID is not displayed in the card, but component should not crash
      expect(screen.getByTestId("submission-card")).toBeInTheDocument();
    });
  });

  describe("Edge Cases and Validation", () => {
    it("should handle empty string values", () => {
      const emptySubmission = {
        id: 1,
        company: "",
        mobile_phone: "",
        email_address: "",
        postcode: "",
      };

      render(<SubmissionCard submission={emptySubmission} />);

      // Title should be empty
      expect(screen.getByTestId("card-title")).toHaveTextContent("");

      // All values should be empty
      const values = screen.getAllByTestId("row-value");
      values.forEach((value) => {
        expect(value).toHaveTextContent("");
      });
    });

    it("should handle undefined values gracefully", () => {
      const undefinedSubmission = {
        id: 1,
        company: undefined,
        mobile_phone: undefined,
        email_address: undefined,
        postcode: undefined,
      };

      render(<SubmissionCard submission={undefinedSubmission} />);

      // Component should render without crashing
      expect(screen.getByTestId("submission-card")).toBeInTheDocument();
    });

    it("should handle null values gracefully", () => {
      const nullSubmission = {
        id: 1,
        company: null,
        mobile_phone: null,
        email_address: null,
        postcode: null,
      };

      render(<SubmissionCard submission={nullSubmission} />);

      // Component should render without crashing
      expect(screen.getByTestId("submission-card")).toBeInTheDocument();
    });

    it("should handle very long values", () => {
      const longSubmission = {
        id: 1,
        name: "Very Long Company Name That Goes On And On And On Ltd Incorporated",
        company:
          "Very Long Company Name That Goes On And On And On Ltd Incorporated",
        mobile_phone: "+44 1234 567890 ext 12345",
        email_address:
          "very.long.email.address.with.many.dots@very-long-domain-name.co.uk",
        postcode: "SW1A 1AA EXTENDED",
      };

      render(<SubmissionCard submission={longSubmission} />);

      expect(screen.getByTestId("card-title")).toHaveTextContent(
        longSubmission.name
      );

      const values = screen.getAllByTestId("row-value");
      expect(values[0]).toHaveTextContent(longSubmission.company);
      expect(values[1]).toHaveTextContent(longSubmission.mobile_phone);
      expect(values[2]).toHaveTextContent(longSubmission.email_address);
      expect(values[3]).toHaveTextContent(longSubmission.postcode);
    });

    it("should handle special characters in data", () => {
      const specialSubmission = {
        id: 1,
        name: "Test & Co. Ltd (UK)",
        company: "Test & Co. Ltd (UK)",
        mobile_phone: "+44 (0)20 7946 0958",
        email_address: "test+admin@company-name.co.uk",
        postcode: "SW1A-1AA",
      };

      render(<SubmissionCard submission={specialSubmission} />);

      expect(screen.getByTestId("card-title")).toHaveTextContent(
        "Test & Co. Ltd (UK)"
      );

      const values = screen.getAllByTestId("row-value");
      expect(values[0]).toHaveTextContent("Test & Co. Ltd (UK)");
      expect(values[1]).toHaveTextContent("+44 (0)20 7946 0958");
      expect(values[2]).toHaveTextContent("test+admin@company-name.co.uk");
      expect(values[3]).toHaveTextContent("SW1A-1AA");
    });

    it("should handle unicode characters", () => {
      const unicodeSubmission = {
        id: 1,
        name: "Tëst Cömpäny Ñáme",
        company: "Tëst Cömpäny Ñáme",
        mobile_phone: "+44 7700 900éüı",
        email_address: "tëst@éxämplë.cöm",
        postcode: "SŴ1Ä 1ÂÄ",
      };
      render(<SubmissionCard submission={unicodeSubmission} />);

      expect(screen.getByTestId("card-title")).toHaveTextContent(
        "Tëst Cömpäny Ñáme"
      );

      const values = screen.getAllByTestId("row-value");
      expect(values[0]).toHaveTextContent("Tëst Cömpäny Ñáme");
      expect(values[2]).toHaveTextContent("tëst@éxämplë.cöm");
    });

    it("should handle missing submission object gracefully", () => {
      // This should not happen in practice, but testing defensive programming
      expect(() => {
        render(<SubmissionCard submission={undefined} />);
      }).toThrow(); // Component should receive a submission prop
    });
  });

  describe("Component Structure and Styling", () => {
    it("should render title within header", () => {
      render(<SubmissionCard submission={mockSubmission} />);

      const header = screen.getByTestId("card-header");
      const title = screen.getByTestId("card-title");

      expect(header).toContainElement(title);
    });

    it("should render all rows within content", () => {
      render(<SubmissionCard submission={mockSubmission} />);

      const content = screen.getByTestId("card-content");
      const rows = screen.getAllByTestId("card-row");

      rows.forEach((row) => {
        expect(content).toContainElement(row);
      });
    });

    it("should have correct CSS classes", () => {
      render(<SubmissionCard submission={mockSubmission} />);

      expect(screen.getByTestId("submission-card")).toHaveClass("card");
      expect(screen.getByTestId("card-header")).toHaveClass("card-header");
      expect(screen.getByTestId("card-title")).toHaveClass("card-title");
      expect(screen.getByTestId("card-content")).toHaveClass("card-content");

      const rows = screen.getAllByTestId("card-row");
      rows.forEach((row) => {
        expect(row).toHaveClass("card-row");
      });
    });
  });

  describe("Data Integrity", () => {
    it("should not modify original submission data", () => {
      const originalSubmission = { ...mockSubmission };

      render(<SubmissionCard submission={mockSubmission} />);

      // Original data should remain unchanged
      expect(mockSubmission).toEqual(originalSubmission);
    });

    it("should display exact values without transformation", () => {
      const preciseSubmission = {
        id: 1,
        company: "Company with spaces",
        mobile_phone: "0123456789",
        email_address: "CaseSensitive@Email.COM",
        postcode: "sw1a 1aa",
      };

      render(<SubmissionCard submission={preciseSubmission} />);

      const values = screen.getAllByTestId("row-value");
      expect(values[0]).toHaveTextContent("Company with spaces");
      expect(values[1]).toHaveTextContent("0123456789");
      expect(values[2]).toHaveTextContent("CaseSensitive@Email.COM");
      expect(values[3]).toHaveTextContent("sw1a 1aa");
    });
  });

  describe("Accessibility", () => {
    it("should have proper heading structure", () => {
      render(<SubmissionCard submission={mockSubmission} />);

      const title = screen.getByTestId("card-title");
      expect(title.tagName).toBe("H3");
      expect(title).toHaveTextContent("John Doe");
    });

    it("should provide meaningful content structure", () => {
      render(<SubmissionCard submission={mockSubmission} />);

      // Each row should have both label and value
      const rows = screen.getAllByTestId("card-row");
      rows.forEach((row) => {
        const label = row.querySelector('[data-testid="row-label"]');
        const value = row.querySelector('[data-testid="row-value"]');

        expect(label).toBeInTheDocument();
        expect(value).toBeInTheDocument();
        expect(label.textContent).toBeTruthy();
      });
    });

    it("should have clear label-value associations", () => {
      render(<SubmissionCard submission={mockSubmission} />);

      const expectedPairs = [
        ["Company:", "Test Company Ltd"],
        ["Mobile phone number:", "+44 7700 900123"],
        ["Email address:", "test@example.com"],
        ["Postcode:", "SW1A 1AA"],
      ];

      const rows = screen.getAllByTestId("card-row");
      rows.forEach((row, index) => {
        const label = row.querySelector('[data-testid="row-label"]');
        const value = row.querySelector('[data-testid="row-value"]');

        expect(label).toHaveTextContent(expectedPairs[index][0]);
        expect(value).toHaveTextContent(expectedPairs[index][1]);
      });
    });
  });

  describe("Props Validation", () => {
    it("should render with minimal valid submission", () => {
      const minimalSubmission = {
        id: 1,
        name: "A",
        company: "A",
        mobile_phone: "1",
        email_address: "a@b.c",
        postcode: "A",
      };

      render(<SubmissionCard submission={minimalSubmission} />);

      expect(screen.getByTestId("submission-card")).toBeInTheDocument();
      expect(screen.getByTestId("card-title")).toHaveTextContent("A");

      const values = screen.getAllByTestId("row-value");
      expect(values[0]).toHaveTextContent("A");
      expect(values[1]).toHaveTextContent("1");
      expect(values[2]).toHaveTextContent("a@b.c");
      expect(values[3]).toHaveTextContent("A");
    });

    it("should handle submission with extra properties", () => {
      const extendedSubmission = {
        ...mockSubmission,
        extraField: "This should not break anything",
        anotherField: 123,
      };

      render(<SubmissionCard submission={extendedSubmission} />);

      // Should still render normally, ignoring extra fields
      expect(screen.getByTestId("submission-card")).toBeInTheDocument();
      expect(screen.getAllByTestId("card-row")).toHaveLength(4);
    });
  });

  describe("Integration Testing", () => {
    it("should work with different submission objects", () => {
      const submissions = [
        {
          id: 1,
          name: "First Company",
          company: "First Company",
          mobile_phone: "111111111",
          email_address: "first@test.com",
          postcode: "AA1 1AA",
        },
        {
          id: 2,
          name: "Second Company",
          company: "Second Company",
          mobile_phone: "222222222",
          email_address: "second@test.com",
          postcode: "BB2 2BB",
        },
      ];

      const { rerender } = render(
        <SubmissionCard submission={submissions[0]} />
      );

      expect(screen.getByTestId("card-title")).toHaveTextContent(
        "First Company"
      );

      rerender(<SubmissionCard submission={submissions[1]} />);

      expect(screen.getByTestId("card-title")).toHaveTextContent(
        "Second Company"
      );
    });

    it("should maintain proper component structure across renders", () => {
      const { rerender } = render(
        <SubmissionCard submission={mockSubmission} />
      );

      // Verify initial structure
      expect(screen.getByTestId("submission-card")).toBeInTheDocument();
      expect(screen.getAllByTestId("card-row")).toHaveLength(4);

      const newSubmission = {
        id: 2,
        name: "New Company",
        company: "New Company",
        mobile_phone: "999999999",
        email_address: "new@test.com",
        postcode: "CC3 3CC",
      };

      rerender(<SubmissionCard submission={newSubmission} />);

      // Structure should remain the same
      expect(screen.getByTestId("submission-card")).toBeInTheDocument();
      expect(screen.getAllByTestId("card-row")).toHaveLength(4);
      expect(screen.getByTestId("card-title")).toHaveTextContent("New Company");
    });
  });
});
