/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import React from "react";
import { render, screen } from "@testing-library/react";
import { HeroSection } from "@/components/features/HeroSection";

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

// Mock Lucide React icons
jest.mock("lucide-react", () => ({
  MoveRight: ({ size, className }) => (
    <svg
      data-testid="move-right-icon"
      className={className}
      width={size}
      height={size}
    >
      <rect width={size} height={size} />
    </svg>
  ),
}));

describe("HeroSection Component", () => {
  describe("Basic Rendering", () => {
    it("should render with default props", () => {
      render(<HeroSection />);

      expect(
        screen.getByText("BECOME A BUMPER APPROVED DEPENDABLE DEALERSHIP")
      ).toBeInTheDocument();
      expect(
        screen.getByText(/Join our network of 3,000\+ garages/)
      ).toBeInTheDocument();
      expect(screen.getByText("Register your interest")).toBeInTheDocument();
      expect(screen.getByText("Already registered?")).toBeInTheDocument();
      expect(screen.getByText("Login")).toBeInTheDocument();
    });

    it("should render trustpilot image with default props", () => {
      render(<HeroSection />);

      const trustpilotImage = screen.getByAltText("Trustpilot Rating");
      expect(trustpilotImage).toBeInTheDocument();
      expect(trustpilotImage).toHaveAttribute("src", "/images/trust_pilot.svg");
      expect(trustpilotImage).toHaveAttribute("width", "200");
      expect(trustpilotImage).toHaveAttribute("height", "40");
    });

    it("should render main title as h1 element", () => {
      render(<HeroSection />);

      const title = screen.getByRole("heading", { level: 1 });
      expect(title).toBeInTheDocument();
      expect(title).toHaveTextContent(
        "BECOME A BUMPER APPROVED DEPENDABLE DEALERSHIP"
      );
    });

    it("should have correct background image styling", () => {
      const { container } = render(<HeroSection />);

      const heroDiv = container.firstChild;
      expect(heroDiv).toHaveStyle({
        backgroundImage: 'url("/images/hero.png")',
        backgroundRepeat: "no-repeat",
        backgroundPosition: "top left",
        backgroundSize: "cover",
      });
    });

    it("should have overlay with correct styling", () => {
      const { container } = render(<HeroSection />);

      const overlay = container.querySelector(".bg-slate-900\\/60");
      expect(overlay).toBeInTheDocument();
      expect(overlay).toHaveClass("absolute", "inset-0", "-z-10");
    });
  });

  describe("Custom Props", () => {
    it("should render custom title", () => {
      const customTitle = "Custom Hero Title";
      render(<HeroSection title={customTitle} />);

      const title = screen.getByRole("heading", { level: 1 });
      expect(title).toHaveTextContent(customTitle);
    });

    it("should render custom subtitle", () => {
      const customSubtitle = "This is a custom subtitle for testing";
      render(<HeroSection subtitle={customSubtitle} />);

      expect(screen.getByText(customSubtitle)).toBeInTheDocument();
    });

    it("should render custom CTA text", () => {
      const customCtaText = "Get Started Now";
      render(<HeroSection ctaText={customCtaText} />);

      expect(screen.getByText(customCtaText)).toBeInTheDocument();
    });

    it("should use custom background image", () => {
      const customBg = "/custom/background.jpg";
      const { container } = render(<HeroSection backgroundImage={customBg} />);

      const heroDiv = container.firstChild;
      expect(heroDiv).toHaveStyle({
        backgroundImage: `url("${customBg}")`,
      });
    });

    it("should use custom trustpilot source", () => {
      const customTrustpilot = "/custom/trustpilot.png";
      render(<HeroSection trustpilotSrc={customTrustpilot} />);

      const trustpilotImage = screen.getByAltText("Trustpilot Rating");
      expect(trustpilotImage).toHaveAttribute("src", customTrustpilot);
    });

    it("should apply custom className", () => {
      const customClass = "bg-red-500 p-4";
      const { container } = render(<HeroSection className={customClass} />);

      const heroDiv = container.firstChild;
      expect(heroDiv).toHaveClass("bg-red-500", "p-4");
    });
  });

  describe("Navigation Links", () => {
    it("should render CTA link with default href", () => {
      render(<HeroSection />);

      const ctaLink = screen.getByText("Register your interest").closest("a");
      expect(ctaLink).toHaveAttribute("href", "/register");
    });

    it("should render custom CTA link", () => {
      const customLink = "/custom-register";
      render(<HeroSection ctaLink={customLink} />);

      const ctaLink = screen.getByText("Register your interest").closest("a");
      expect(ctaLink).toHaveAttribute("href", customLink);
    });

    it("should render login link with default href", () => {
      render(<HeroSection />);

      const loginLink = screen.getByText("Login");
      expect(loginLink).toHaveAttribute("href", "#");
    });

    it("should render custom login link", () => {
      const customLoginLink = "/custom-login";
      render(<HeroSection loginLink={customLoginLink} />);

      const loginLink = screen.getByText("Login");
      expect(loginLink).toHaveAttribute("href", customLoginLink);
    });

    it("should render login link with correct styling", () => {
      render(<HeroSection />);

      const loginLink = screen.getByText("Login");
      expect(loginLink).toHaveClass(
        "text-brand-green",
        "hover:text-brand-green/80",
        "font-semibold",
        "transition-colors"
      );
    });
  });

  describe("Button Component Integration", () => {
    it("should render CTA button with correct size and styling", () => {
      render(<HeroSection />);

      // Button should be inside the link
      const button = screen.getByRole("button");
      expect(button).toBeInTheDocument();
      expect(button).toHaveTextContent("Register your interest");
    });

    it("should render MoveRight icon in button", () => {
      render(<HeroSection />);

      const icon = screen.getByTestId("move-right-icon");
      expect(icon).toBeInTheDocument();
      expect(icon).toHaveAttribute("width", "20");
      expect(icon).toHaveAttribute("height", "20");
    });

    it("should render custom CTA text in button", () => {
      const customText = "Join Today";
      render(<HeroSection ctaText={customText} />);

      const button = screen.getByRole("button");
      expect(button).toHaveTextContent(customText);
    });
  });

  describe("Layout and Styling", () => {
    it("should have correct main container classes", () => {
      const { container } = render(<HeroSection />);

      const heroDiv = container.firstChild;
      expect(heroDiv).toHaveClass(
        "relative",
        "z-20",
        "min-h-screen",
        "flex",
        "flex-col",
        "pt-40",
        "pb-20",
        "transition-all",
        "duration-300",
        "ease-in-out"
      );
    });

    it("should have correct title styling classes", () => {
      render(<HeroSection />);

      const title = screen.getByRole("heading", { level: 1 });
      expect(title).toHaveClass(
        "text-white",
        "font-black",
        "text-8xl",
        "lg:text-9xl",
        "leading-none",
        "mb-2",
        "font-family-display",
        "tracking-wide",
        "transition-all",
        "duration-300",
        "ease-in-out"
      );
    });

    it("should have correct subtitle styling classes", () => {
      render(<HeroSection />);

      const subtitle = screen.getByText(/Join our network of 3,000\+ garages/);
      expect(subtitle).toHaveClass(
        "text-white",
        "text-2xl",
        "lg:text-3xl",
        "font-light",
        "mb-4",
        "md:mb-6",
        "leading-relaxed"
      );
    });

    it("should have correct trustpilot image classes", () => {
      render(<HeroSection />);

      const trustpilotImage = screen.getByAltText("Trustpilot Rating");
      expect(trustpilotImage).toHaveClass("h-10", "w-auto");
    });
  });

  describe("Responsive Design", () => {
    it("should have responsive padding classes", () => {
      const { container } = render(<HeroSection />);

      // Check trustpilot container
      const trustpilotContainer = container.querySelector(".px-10.md\\:px-20");
      expect(trustpilotContainer).toBeInTheDocument();

      // Check main content container
      const mainContainer = container.querySelectorAll(".px-10.md\\:px-20")[1];
      expect(mainContainer).toBeInTheDocument();
    });

    it("should have responsive text size classes", () => {
      render(<HeroSection />);

      const title = screen.getByRole("heading", { level: 1 });
      expect(title).toHaveClass("text-8xl", "lg:text-9xl");

      const subtitle = screen.getByText(/Join our network of 3,000\+ garages/);
      expect(subtitle).toHaveClass("text-2xl", "lg:text-3xl");
    });

    it("should have responsive max-width for subtitle container", () => {
      const { container } = render(<HeroSection />);

      const subtitleContainer = container.querySelector(
        ".max-w-3xl.xl\\:max-w-4xl"
      );
      expect(subtitleContainer).toBeInTheDocument();
    });

    it("should have responsive button width classes", () => {
      render(<HeroSection />);

      const linkElement = screen
        .getByText("Register your interest")
        .closest("a");
      expect(linkElement).toHaveClass("w-full", "md:w-auto");
    });
  });

  describe("Content Structure", () => {
    it("should have proper content hierarchy", () => {
      render(<HeroSection />);

      const title = screen.getByRole("heading", { level: 1 });
      const subtitle = screen.getByText(/Join our network of 3,000\+ garages/);
      const button = screen.getByRole("button");
      const loginText = screen.getByText("Already registered?");

      expect(title).toBeInTheDocument();
      expect(subtitle).toBeInTheDocument();
      expect(button).toBeInTheDocument();
      expect(loginText).toBeInTheDocument();
    });

    it('should render "Already registered?" text with correct styling', () => {
      render(<HeroSection />);

      const alreadyRegistered = screen.getByText("Already registered?");
      expect(alreadyRegistered).toHaveClass("text-white/80");

      const parentDiv = alreadyRegistered.closest("div");
      expect(parentDiv).toHaveClass("text-white", "text-xl");
    });

    it("should have proper flex layout for CTA section", () => {
      const { container } = render(<HeroSection />);

      const ctaContainer = container.querySelector(
        ".flex.flex-col.gap-4.md\\:gap-6"
      );
      expect(ctaContainer).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should have meaningful alt text for images", () => {
      render(<HeroSection />);

      const trustpilotImage = screen.getByAltText("Trustpilot Rating");
      expect(trustpilotImage).toBeInTheDocument();
    });

    it("should have proper heading structure", () => {
      render(<HeroSection />);

      const mainHeading = screen.getByRole("heading", { level: 1 });
      expect(mainHeading).toBeInTheDocument();
    });

    it("should have accessible button", () => {
      render(<HeroSection />);

      const button = screen.getByRole("button");
      expect(button).toBeInTheDocument();
      expect(button).toHaveAccessibleName("Register your interest");
    });

    it("should have accessible links", () => {
      render(<HeroSection />);

      const ctaLink = screen.getByText("Register your interest").closest("a");
      const loginLink = screen.getByText("Login");

      expect(ctaLink).toHaveAttribute("href");
      expect(loginLink).toHaveAttribute("href");
    });
  });

  describe("Edge Cases", () => {
    it("should handle empty string props gracefully", () => {
      render(<HeroSection title="" subtitle="" ctaText="" />);

      // Component should still render without crashing
      const { container } = render(<HeroSection />);
      expect(container.firstChild).toBeInTheDocument();
    });

    it("should handle very long text content", () => {
      const longTitle = "A".repeat(200);
      const longSubtitle = "B".repeat(500);

      render(<HeroSection title={longTitle} subtitle={longSubtitle} />);

      expect(screen.getByText(longTitle)).toBeInTheDocument();
      expect(screen.getByText(longSubtitle)).toBeInTheDocument();
    });

    it("should handle special characters in text", () => {
      const specialTitle =
        'Title with <script>alert("test")</script> & symbols';
      const specialSubtitle = 'Subtitle with "quotes" & ampersands';

      render(<HeroSection title={specialTitle} subtitle={specialSubtitle} />);

      expect(screen.getByText(specialTitle)).toBeInTheDocument();
      expect(screen.getByText(specialSubtitle)).toBeInTheDocument();
    });

    it("should handle undefined props gracefully", () => {
      render(<HeroSection title={undefined} subtitle={undefined} />);

      // Should fall back to defaults
      expect(
        screen.getByText("BECOME A BUMPER APPROVED DEPENDABLE DEALERSHIP")
      ).toBeInTheDocument();
    });
  });

  describe("Integration Testing", () => {
    it("should work with all custom props together", () => {
      const customProps = {
        backgroundImage: "/custom/bg.jpg",
        title: "Custom Title",
        subtitle: "Custom subtitle text",
        ctaText: "Custom CTA",
        ctaLink: "/custom-register",
        loginLink: "/custom-login",
        trustpilotSrc: "/custom/trustpilot.svg",
        className: "custom-hero-class",
      };

      const { container } = render(<HeroSection {...customProps} />);

      // Verify all custom props are applied
      expect(screen.getByText(customProps.title)).toBeInTheDocument();
      expect(screen.getByText(customProps.subtitle)).toBeInTheDocument();
      expect(screen.getByText(customProps.ctaText)).toBeInTheDocument();

      const ctaLink = screen.getByText(customProps.ctaText).closest("a");
      expect(ctaLink).toHaveAttribute("href", customProps.ctaLink);

      const loginLink = screen.getByText("Login");
      expect(loginLink).toHaveAttribute("href", customProps.loginLink);

      const trustpilotImage = screen.getByAltText("Trustpilot Rating");
      expect(trustpilotImage).toHaveAttribute("src", customProps.trustpilotSrc);

      const heroDiv = container.firstChild;
      expect(heroDiv).toHaveClass(customProps.className);
      expect(heroDiv).toHaveStyle({
        backgroundImage: `url("${customProps.backgroundImage}")`,
      });
    });

    it("should maintain proper component structure", () => {
      render(<HeroSection />);

      // Verify the main structural elements exist
      const title = screen.getByRole("heading", { level: 1 });
      const subtitle = screen.getByText(/Join our network/);
      const button = screen.getByRole("button");
      const trustpilot = screen.getByAltText("Trustpilot Rating");
      const loginLink = screen.getByText("Login");

      expect(title).toBeInTheDocument();
      expect(subtitle).toBeInTheDocument();
      expect(button).toBeInTheDocument();
      expect(trustpilot).toBeInTheDocument();
      expect(loginLink).toBeInTheDocument();
    });
  });
});
