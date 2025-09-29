/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import React from "react";
import { render, screen } from "@testing-library/react";
import { PayLaterSection } from "@/components/features/PayLaterSection";

// Mock Next.js components
jest.mock("next/image", () => {
  const MockImage = ({ src, alt, width, height, className, ...props }) => {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        {...props}
      />
    );
  };
  MockImage.displayName = "Image";
  return MockImage;
});

jest.mock("next/link", () => {
  const MockLink = ({ href, children, className, ...props }) => {
    return (
      <a href={href} className={className} {...props}>
        {children}
      </a>
    );
  };
  MockLink.displayName = "Link";
  return MockLink;
});

// Mock UI components
jest.mock("@/components/ui", () => ({
  Button: ({ children, size, className, ...props }) => (
    <button className={`btn ${size} ${className}`} {...props}>
      {children}
    </button>
  ),
  Logo: ({ size = 18 }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/icons/logo.svg"
      alt="BMP Logo"
      data-testid="logo"
      data-size={size}
    />
  ),
}));

describe("PayLaterSection Component", () => {
  describe("Basic Rendering", () => {
    it("should render with default props", () => {
      render(<PayLaterSection />);

      // Check title and description
      expect(screen.getByText("PAYLATER")).toBeInTheDocument();
      expect(
        screen.getByText(/Give customers more flexibility at checkout/)
      ).toBeInTheDocument();

      // Check headlines
      expect(screen.getByText("No risk to your business.")).toBeInTheDocument();
      expect(
        screen.getByText("No worries for your customers.")
      ).toBeInTheDocument();

      // Check process intro
      expect(screen.getByText("It's as simple as:")).toBeInTheDocument();

      // Check CTA button
      expect(screen.getByText("Register your interest →")).toBeInTheDocument();
    });

    it("should render logo with correct size", () => {
      render(<PayLaterSection />);

      const logo = screen.getByTestId("logo");
      expect(logo).toBeInTheDocument();
      expect(logo).toHaveAttribute("data-size", "18");
      expect(logo).toHaveAttribute("src", "/icons/logo.svg");
      expect(logo).toHaveAttribute("alt", "BMP Logo");
    });

    it("should have correct main container classes", () => {
      const { container } = render(<PayLaterSection />);

      const mainContainer = container.firstChild;
      expect(mainContainer).toHaveClass(
        "grid",
        "grid-cols-12",
        "gap-8",
        "px-6",
        "md:px-8",
        "lg:px-20",
        "py-10",
        "md:py-20",
        "bg-white"
      );
    });

    it("should render title as h1 element", () => {
      render(<PayLaterSection />);

      const title = screen.getByRole("heading", { level: 1 });
      expect(title).toBeInTheDocument();
      expect(title).toHaveTextContent("PAYLATER");
    });

    it("should have correct title styling classes", () => {
      render(<PayLaterSection />);

      const title = screen.getByRole("heading", { level: 1 });
      expect(title).toHaveClass(
        "font-family-display",
        "text-5xl",
        "md:text-6xl",
        "lg:text-7xl",
        "font-bold"
      );
    });
  });

  describe("Custom Props", () => {
    it("should render custom title", () => {
      const customTitle = "CUSTOM PAYLATER";
      render(<PayLaterSection title={customTitle} />);

      const title = screen.getByRole("heading", { level: 1 });
      expect(title).toHaveTextContent(customTitle);
    });

    it("should render custom description", () => {
      const customDescription =
        "This is a custom description for testing purposes";
      render(<PayLaterSection description={customDescription} />);

      expect(screen.getByText(customDescription)).toBeInTheDocument();
    });

    it("should render custom headlines", () => {
      const customHeadlines = [
        "Custom headline 1",
        "Custom headline 2",
        "Custom headline 3",
      ];
      render(<PayLaterSection headlines={customHeadlines} />);

      customHeadlines.forEach((headline) => {
        expect(screen.getByText(headline)).toBeInTheDocument();
      });

      // Should not render default headlines
      expect(
        screen.queryByText("No risk to your business.")
      ).not.toBeInTheDocument();
      expect(
        screen.queryByText("No worries for your customers.")
      ).not.toBeInTheDocument();
    });

    it("should render custom CTA text and href", () => {
      const customCtaText = "Get Started Now";
      const customCtaHref = "/get-started";
      render(
        <PayLaterSection ctaText={customCtaText} ctaHref={customCtaHref} />
      );

      expect(screen.getByText(customCtaText)).toBeInTheDocument();

      const ctaLink = screen.getByText(customCtaText).closest("a");
      expect(ctaLink).toHaveAttribute("href", customCtaHref);
    });

    it("should use custom image sources", () => {
      const customMobileImage = "/custom/mobile.jpg";
      const customDesktopImage = "/custom/desktop.jpg";

      render(
        <PayLaterSection
          mobileImageSrc={customMobileImage}
          desktopImageSrc={customDesktopImage}
        />
      );

      const mobileImage = screen.getByAltText("PayLater Mobile App");
      expect(mobileImage).toHaveAttribute("src", customMobileImage);

      const desktopImage = screen.getByAltText("PayLater Desktop App");
      expect(desktopImage).toHaveAttribute("src", customDesktopImage);
    });

    it("should apply custom className", () => {
      const customClass = "bg-gray-100 border-2";
      const { container } = render(<PayLaterSection className={customClass} />);

      const mainContainer = container.firstChild;
      expect(mainContainer).toHaveClass("bg-gray-100", "border-2");
    });
  });

  describe("Process Steps", () => {
    it("should render default process steps", () => {
      render(<PayLaterSection />);

      // Check step titles
      expect(screen.getByText("FIX IT")).toBeInTheDocument();
      expect(screen.getByText("SPLIT IT")).toBeInTheDocument();
      expect(screen.getByText("SORTED")).toBeInTheDocument();

      // Check step numbers
      expect(screen.getByText("1")).toBeInTheDocument();
      expect(screen.getByText("2")).toBeInTheDocument();
      expect(screen.getByText("3")).toBeInTheDocument();
    });

    it("should render step descriptions", () => {
      render(<PayLaterSection />);

      expect(
        screen.getByText(/Your customers bring their vehicle to you/)
      ).toBeInTheDocument();
      expect(
        screen.getByText(/When the customer gets their bill or quote/)
      ).toBeInTheDocument();
      expect(
        screen.getByText(/You and your customer part ways happy/)
      ).toBeInTheDocument();
    });

    it("should render custom process steps", () => {
      const customSteps = [
        { number: 1, title: "Step One", description: "First step description" },
        {
          number: 2,
          title: "Step Two",
          description: "Second step description",
        },
      ];

      render(<PayLaterSection processSteps={customSteps} />);

      expect(screen.getByText("Step One")).toBeInTheDocument();
      expect(screen.getByText("Step Two")).toBeInTheDocument();
      expect(screen.getByText("First step description")).toBeInTheDocument();
      expect(screen.getByText("Second step description")).toBeInTheDocument();

      // Should not render default steps
      expect(screen.queryByText("FIX IT")).not.toBeInTheDocument();
      expect(screen.queryByText("SPLIT IT")).not.toBeInTheDocument();
    });

    it("should have correct step number styling", () => {
      render(<PayLaterSection />);

      const stepNumber = screen.getByText("1").closest("div");
      expect(stepNumber).toHaveClass(
        "flex-shrink-0",
        "w-8",
        "h-8",
        "bg-brand-orange",
        "text-brand-black",
        "rounded-full",
        "flex",
        "items-center",
        "justify-center",
        "font-bold",
        "border",
        "border-brand-black"
      );
    });

    it("should handle empty process steps array", () => {
      render(<PayLaterSection processSteps={[]} />);

      // Should still render other content
      expect(screen.getByText("PAYLATER")).toBeInTheDocument();
      expect(screen.getByText("It's as simple as:")).toBeInTheDocument();

      // Should not render any step numbers
      expect(screen.queryByText("1")).not.toBeInTheDocument();
      expect(screen.queryByText("FIX IT")).not.toBeInTheDocument();
    });
  });

  describe("Responsive Images", () => {
    it("should render mobile image with correct attributes", () => {
      render(<PayLaterSection />);

      const mobileImage = screen.getByAltText("PayLater Mobile App");
      expect(mobileImage).toBeInTheDocument();
      expect(mobileImage).toHaveAttribute("src", "/images/mobile_app.png");
      expect(mobileImage).toHaveAttribute("width", "300");
      expect(mobileImage).toHaveAttribute("height", "400");
    });

    it("should render desktop image with correct attributes", () => {
      render(<PayLaterSection />);

      const desktopImage = screen.getByAltText("PayLater Desktop App");
      expect(desktopImage).toBeInTheDocument();
      expect(desktopImage).toHaveAttribute("src", "/images/mobile_app.png");
      expect(desktopImage).toHaveAttribute("width", "400");
      expect(desktopImage).toHaveAttribute("height", "600");
    });

    it("should have mobile image with responsive classes", () => {
      render(<PayLaterSection />);

      const mobileImage = screen.getByAltText("PayLater Mobile App");
      expect(mobileImage).toHaveClass(
        "w-full",
        "max-w-xs",
        "min-w-[320px]",
        "h-auto",
        "object-contain"
      );
    });

    it("should have desktop image with responsive classes", () => {
      render(<PayLaterSection />);

      const desktopImage = screen.getByAltText("PayLater Desktop App");
      expect(desktopImage).toHaveClass(
        "w-full",
        "max-w-sm",
        "min-w-[300px]",
        "h-auto",
        "object-contain"
      );
    });

    it("should have mobile image container with correct classes", () => {
      const { container } = render(<PayLaterSection />);

      const mobileImageContainer = container.querySelector(
        ".md\\:hidden.flex.justify-center.py-4"
      );
      expect(mobileImageContainer).toBeInTheDocument();
    });

    it("should have desktop image container with correct classes", () => {
      const { container } = render(<PayLaterSection />);

      const desktopImageContainer = container.querySelector(
        ".hidden.md\\:flex.md\\:col-span-5"
      );
      expect(desktopImageContainer).toBeInTheDocument();
      expect(desktopImageContainer).toHaveClass(
        "justify-center",
        "items-center"
      );
    });
  });

  describe("Layout and Grid System", () => {
    it("should have correct content column classes", () => {
      const { container } = render(<PayLaterSection />);

      const contentColumn = container.querySelector(
        ".col-span-12.md\\:col-span-7"
      );
      expect(contentColumn).toBeInTheDocument();
      expect(contentColumn).toHaveClass("space-y-6");
    });

    it("should have correct header section spacing", () => {
      const { container } = render(<PayLaterSection />);

      const headerSection = container.querySelector(".space-y-1");
      expect(headerSection).toBeInTheDocument();
    });

    it("should have correct process steps section spacing", () => {
      const { container } = render(<PayLaterSection />);

      const processSection = container.querySelector(".space-y-8.mt-8");
      expect(processSection).toBeInTheDocument();
    });

    it("should have correct headlines section spacing", () => {
      const { container } = render(<PayLaterSection />);

      const headlinesSection = container.querySelector(".space-y-1");
      expect(headlinesSection).toBeInTheDocument();
    });
  });

  describe("Typography and Styling", () => {
    it("should have correct description styling", () => {
      render(<PayLaterSection />);

      const description = screen.getByText(/Give customers more flexibility/);
      expect(description).toHaveClass("text-xl", "leading-relaxed", "max-w-xl");
    });

    it("should have correct headline styling", () => {
      render(<PayLaterSection />);

      const headline = screen.getByText("No risk to your business.");
      expect(headline).toHaveClass(
        "text-3xl",
        "md:text-4xl",
        "font-bold",
        "text-brand-orange",
        "leading-tight"
      );
    });

    it("should render headlines as h2 elements", () => {
      render(<PayLaterSection />);

      const headlines = screen.getAllByRole("heading", { level: 2 });
      expect(headlines).toHaveLength(2); // Default has 2 headlines
      expect(headlines[0]).toHaveTextContent("No risk to your business.");
      expect(headlines[1]).toHaveTextContent("No worries for your customers.");
    });

    it("should have correct process intro styling", () => {
      render(<PayLaterSection />);

      const processIntro = screen.getByText("It's as simple as:");
      expect(processIntro).toHaveClass("text-lg", "font-bold", "text-gray-800");
    });

    it("should have correct step title styling", () => {
      render(<PayLaterSection />);

      const stepTitle = screen.getByText("FIX IT");
      expect(stepTitle).toHaveClass("font-bold", "mb-1");
      expect(stepTitle.tagName).toBe("H3");
    });

    it("should have correct step content layout", () => {
      const { container } = render(<PayLaterSection />);

      const stepContainer = container.querySelector(".flex.gap-4");
      expect(stepContainer).toBeInTheDocument();

      const stepContent = container.querySelector(".text-lg");
      expect(stepContent).toBeInTheDocument();
    });
  });

  describe("CTA Button", () => {
    it("should render CTA button with correct styling", () => {
      render(<PayLaterSection />);

      const button = screen
        .getByText("Register your interest →")
        .closest("button");
      expect(button).toBeInTheDocument();
      expect(button).toHaveClass(
        "font-semibold",
        "px-8",
        "py-4",
        "rounded-full",
        "text-lg"
      );
    });

    it("should have correct button size", () => {
      render(<PayLaterSection />);

      const button = screen
        .getByText("Register your interest →")
        .closest("button");
      expect(button).toHaveClass("btn", "lg");
    });

    it("should link to correct href", () => {
      render(<PayLaterSection />);

      const ctaLink = screen.getByText("Register your interest →").closest("a");
      expect(ctaLink).toHaveAttribute("href", "/register");
    });

    it("should have correct CTA container styling", () => {
      const { container } = render(<PayLaterSection />);

      const ctaContainer = container.querySelector(".pt-6");
      expect(ctaContainer).toBeInTheDocument();
    });

    it("should render custom CTA text and link", () => {
      render(<PayLaterSection ctaText="Start Now" ctaHref="/start" />);

      expect(screen.getByText("Start Now")).toBeInTheDocument();

      const ctaLink = screen.getByText("Start Now").closest("a");
      expect(ctaLink).toHaveAttribute("href", "/start");
    });
  });

  describe("Responsive Design", () => {
    it("should have responsive padding classes", () => {
      const { container } = render(<PayLaterSection />);

      const mainContainer = container.firstChild;
      expect(mainContainer).toHaveClass(
        "px-6",
        "md:px-8",
        "lg:px-20",
        "py-10",
        "md:py-20"
      );
    });

    it("should have responsive title text sizes", () => {
      render(<PayLaterSection />);

      const title = screen.getByRole("heading", { level: 1 });
      expect(title).toHaveClass("text-5xl", "md:text-6xl", "lg:text-7xl");
    });

    it("should have responsive headline text sizes", () => {
      render(<PayLaterSection />);

      const headline = screen.getByText("No risk to your business.");
      expect(headline).toHaveClass("text-3xl", "md:text-4xl");
    });

    it("should have responsive grid columns", () => {
      const { container } = render(<PayLaterSection />);

      const contentColumn = container.querySelector(
        ".col-span-12.md\\:col-span-7"
      );
      expect(contentColumn).toBeInTheDocument();

      const imageColumn = container.querySelector(".md\\:col-span-5");
      expect(imageColumn).toBeInTheDocument();
    });

    it("should show mobile image only on mobile", () => {
      const { container } = render(<PayLaterSection />);

      const mobileImageContainer = container.querySelector(".md\\:hidden");
      expect(mobileImageContainer).toBeInTheDocument();
    });

    it("should show desktop image only on desktop", () => {
      const { container } = render(<PayLaterSection />);

      const desktopImageContainer =
        container.querySelector(".hidden.md\\:flex");
      expect(desktopImageContainer).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should have proper heading hierarchy", () => {
      render(<PayLaterSection />);

      const h1 = screen.getByRole("heading", { level: 1 });
      const h2s = screen.getAllByRole("heading", { level: 2 });
      const h3s = screen.getAllByRole("heading", { level: 3 });

      expect(h1).toBeInTheDocument();
      expect(h2s.length).toBeGreaterThan(0);
      expect(h3s.length).toBeGreaterThan(0);
    });

    it("should have meaningful alt text for images", () => {
      render(<PayLaterSection />);

      const mobileImage = screen.getByAltText("PayLater Mobile App");
      const desktopImage = screen.getByAltText("PayLater Desktop App");
      const logo = screen.getByAltText("BMP Logo");

      expect(mobileImage).toBeInTheDocument();
      expect(desktopImage).toBeInTheDocument();
      expect(logo).toBeInTheDocument();
    });

    it("should have accessible button", () => {
      render(<PayLaterSection />);

      const button = screen.getByRole("button");
      expect(button).toBeInTheDocument();
      expect(button).toHaveAccessibleName("Register your interest →");
    });

    it("should have accessible links", () => {
      render(<PayLaterSection />);

      const ctaLink = screen.getByText("Register your interest →").closest("a");
      expect(ctaLink).toHaveAttribute("href");
    });
  });

  describe("Edge Cases", () => {
    it("should handle empty headlines array", () => {
      render(<PayLaterSection headlines={[]} />);

      // Should still render other content
      expect(screen.getByText("PAYLATER")).toBeInTheDocument();
      expect(screen.getByText("It's as simple as:")).toBeInTheDocument();

      // Should not render default headlines
      expect(
        screen.queryByText("No risk to your business.")
      ).not.toBeInTheDocument();
    });

    it("should handle undefined props gracefully", () => {
      render(
        <PayLaterSection
          title={undefined}
          description={undefined}
          ctaText={undefined}
        />
      );

      // Should fall back to defaults
      expect(screen.getByText("PAYLATER")).toBeInTheDocument();
      expect(
        screen.getByText(/Give customers more flexibility/)
      ).toBeInTheDocument();
      expect(screen.getByText("Register your interest →")).toBeInTheDocument();
    });

    it("should handle very long text content", () => {
      const longTitle = "A".repeat(100);
      const longDescription = "B".repeat(500);

      render(
        <PayLaterSection title={longTitle} description={longDescription} />
      );

      expect(screen.getByText(longTitle)).toBeInTheDocument();
      expect(screen.getByText(longDescription)).toBeInTheDocument();
    });

    it("should handle special characters in text", () => {
      const specialTitle = "PAY & LATER <NOW>";
      const specialDescription = 'Description with "quotes" & symbols';

      render(
        <PayLaterSection
          title={specialTitle}
          description={specialDescription}
        />
      );

      expect(screen.getByText(specialTitle)).toBeInTheDocument();
      expect(screen.getByText(specialDescription)).toBeInTheDocument();
    });

    it("should handle single headline", () => {
      const singleHeadline = ["Only one headline"];
      render(<PayLaterSection headlines={singleHeadline} />);

      expect(screen.getByText("Only one headline")).toBeInTheDocument();

      const h2s = screen.getAllByRole("heading", { level: 2 });
      expect(h2s).toHaveLength(1);
    });

    it("should handle process steps with zero number", () => {
      const zeroSteps = [
        { number: 0, title: "Zero Step", description: "Zero description" },
      ];
      render(<PayLaterSection processSteps={zeroSteps} />);

      expect(screen.getByText("0")).toBeInTheDocument();
      expect(screen.getByText("Zero Step")).toBeInTheDocument();
    });
  });

  describe("Integration Testing", () => {
    it("should work with all custom props together", () => {
      const customProps = {
        title: "CUSTOM PAY",
        description: "Custom description text",
        headlines: ["Custom headline 1", "Custom headline 2"],
        processSteps: [
          {
            number: 1,
            title: "Custom Step 1",
            description: "Custom description 1",
          },
          {
            number: 2,
            title: "Custom Step 2",
            description: "Custom description 2",
          },
        ],
        ctaText: "Custom CTA",
        ctaHref: "/custom",
        mobileImageSrc: "/custom/mobile.png",
        desktopImageSrc: "/custom/desktop.png",
        className: "custom-section-class",
      };

      const { container } = render(<PayLaterSection {...customProps} />);

      // Verify all custom props are applied
      expect(screen.getByText("CUSTOM PAY")).toBeInTheDocument();
      expect(screen.getByText("Custom description text")).toBeInTheDocument();
      expect(screen.getByText("Custom headline 1")).toBeInTheDocument();
      expect(screen.getByText("Custom headline 2")).toBeInTheDocument();
      expect(screen.getByText("Custom Step 1")).toBeInTheDocument();
      expect(screen.getByText("Custom Step 2")).toBeInTheDocument();
      expect(screen.getByText("Custom CTA")).toBeInTheDocument();

      const ctaLink = screen.getByText("Custom CTA").closest("a");
      expect(ctaLink).toHaveAttribute("href", "/custom");

      const mobileImage = screen.getByAltText("PayLater Mobile App");
      expect(mobileImage).toHaveAttribute("src", "/custom/mobile.png");

      const desktopImage = screen.getByAltText("PayLater Desktop App");
      expect(desktopImage).toHaveAttribute("src", "/custom/desktop.png");

      const mainContainer = container.firstChild;
      expect(mainContainer).toHaveClass("custom-section-class");
    });

    it("should maintain proper component structure", () => {
      render(<PayLaterSection />);

      // Verify main structural elements exist
      const title = screen.getByRole("heading", { level: 1 });
      const description = screen.getByText(/Give customers more flexibility/);
      const headlines = screen.getAllByRole("heading", { level: 2 });
      const processIntro = screen.getByText("It's as simple as:");
      const steps = screen.getAllByRole("heading", { level: 3 });
      const button = screen.getByRole("button");
      const logo = screen.getByTestId("logo");
      const mobileImage = screen.getByAltText("PayLater Mobile App");
      const desktopImage = screen.getByAltText("PayLater Desktop App");

      expect(title).toBeInTheDocument();
      expect(description).toBeInTheDocument();
      expect(headlines.length).toBeGreaterThan(0);
      expect(processIntro).toBeInTheDocument();
      expect(steps.length).toBeGreaterThan(0);
      expect(button).toBeInTheDocument();
      expect(logo).toBeInTheDocument();
      expect(mobileImage).toBeInTheDocument();
      expect(desktopImage).toBeInTheDocument();
    });

    it("should handle mixed content properly", () => {
      const mixedProps = {
        headlines: [
          "Brief",
          "This is a very long headline that spans multiple lines",
        ],
        processSteps: [
          { number: 1, title: "A", description: "Short step description" },
          {
            number: 2,
            title: "Very Long Title Here",
            description:
              "Very long description that explains the process in great detail with lots of information",
          },
        ],
      };

      render(<PayLaterSection {...mixedProps} />);

      expect(screen.getByText("Brief")).toBeInTheDocument();
      expect(
        screen.getByText(
          "This is a very long headline that spans multiple lines"
        )
      ).toBeInTheDocument();
      expect(screen.getByText("Very Long Title Here")).toBeInTheDocument();
      expect(screen.getByText("Short step description")).toBeInTheDocument();
      expect(
        screen.getByText(/Very long description that explains/)
      ).toBeInTheDocument();
    });
  });
});
