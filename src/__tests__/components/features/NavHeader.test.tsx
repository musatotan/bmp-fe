/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { NavHeader } from "@/components/features/NavHeader";

// Mock Next.js hooks and components
const mockPathname = "/";
jest.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
}));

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
  Logo: ({ size = "lg" }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/icons/logo.svg"
      alt="BMP Logo"
      data-testid="logo"
      data-size={size}
    />
  ),
}));

// Mock Lucide React icons
jest.mock("lucide-react", () => ({
  LogInIcon: ({ size }) => (
    <svg data-testid="login-icon" width={size} height={size}>
      <rect width={size} height={size} />
    </svg>
  ),
}));

describe("NavHeader Component", () => {
  describe("Basic Rendering", () => {
    it("should render with default props", () => {
      render(<NavHeader />);

      // Check navigation tabs
      expect(screen.getByText("For business")).toBeInTheDocument();
      expect(screen.getByText("For drivers")).toBeInTheDocument();

      // Check logo and text
      expect(screen.getByTestId("logo")).toBeInTheDocument();
      expect(screen.getByText("for business")).toBeInTheDocument();

      // Check buttons
      expect(screen.getByText("Partner Login")).toBeInTheDocument();
      expect(screen.getByText("Register")).toBeInTheDocument();
    });

    it("should render logo with correct size", () => {
      render(<NavHeader />);

      const logo = screen.getByTestId("logo");
      expect(logo).toHaveAttribute("data-size", "lg");
      expect(logo).toHaveAttribute("src", "/icons/logo.svg");
      expect(logo).toHaveAttribute("alt", "BMP Logo");
    });

    it("should have correct container structure", () => {
      const { container } = render(<NavHeader />);

      const mainContainer = container.firstChild;
      expect(mainContainer).toHaveClass(
        "fixed",
        "top-0",
        "left-0",
        "right-0",
        "flex",
        "flex-col",
        "w-full",
        "z-50"
      );
    });

    it("should render top navigation bar", () => {
      const { container } = render(<NavHeader />);

      const topBar = container.querySelector(".bg-brand-black");
      expect(topBar).toBeInTheDocument();
      expect(topBar).toHaveClass(
        "absolute",
        "top-0",
        "w-full",
        "h-16",
        "px-4",
        "md:px-20",
        "rounded-b-3xl",
        "flex",
        "items-center",
        "justify-between",
        "z-30"
      );
    });

    it("should render bottom orange bar", () => {
      const { container } = render(<NavHeader />);

      const bottomBar = container.querySelector(".w-full.h-32.bg-brand-orange");
      expect(bottomBar).toBeInTheDocument();
      expect(bottomBar).toHaveClass(
        "w-full",
        "h-32",
        "rounded-b-3xl",
        "flex",
        "items-end",
        "justify-between",
        "px-6",
        "md:px-20",
        "pb-2",
        "-mt-2",
        "pt-5",
        "z-20"
      );
    });
  });

  describe("Navigation Tabs", () => {
    it("should render default tabs with correct links", () => {
      render(<NavHeader />);

      const businessTab = screen.getByText("For business").closest("a");
      const driversTab = screen.getByText("For drivers").closest("a");

      expect(businessTab).toHaveAttribute("href", "/");
      expect(driversTab).toHaveAttribute("href", "#");
    });

    it("should show active indicator for active tab", () => {
      const { container } = render(<NavHeader />);

      // "For business" should be active by default
      const activeIndicator = container.querySelector(
        ".bg-brand-orange.-bottom-2"
      );
      expect(activeIndicator).toBeInTheDocument();
      expect(activeIndicator).toHaveClass(
        "absolute",
        "w-[60%]",
        "h-3.5",
        "rounded-md"
      );
    });

    it("should apply hover styles to tab links", () => {
      render(<NavHeader />);

      const businessLink = screen.getByText("For business");
      expect(businessLink).toHaveClass(
        "transition-all",
        "duration-300",
        "ease-in-out",
        "cursor-pointer",
        "hover:text-brand-orange"
      );
    });

    it("should render custom tabs when provided", () => {
      const customTabs = [
        { label: "Home", href: "/home", isActive: () => true },
        { label: "About", href: "/about", isActive: () => false },
        { label: "Services", href: "/services", isActive: () => false },
      ];

      render(<NavHeader tabs={customTabs} />);

      expect(screen.getByText("Home")).toBeInTheDocument();
      expect(screen.getByText("About")).toBeInTheDocument();
      expect(screen.getByText("Services")).toBeInTheDocument();

      // Should not render default tabs
      expect(screen.queryByText("For business")).not.toBeInTheDocument();
      expect(screen.queryByText("For drivers")).not.toBeInTheDocument();
    });

    it("should handle tab borders correctly", () => {
      const { container } = render(<NavHeader />);

      const tabContainers = container.querySelectorAll(
        ".relative.flex.items-center"
      );

      // First tab should have border
      expect(tabContainers[0]).toHaveClass("border-r", "border-r-gray-400");

      // Last tab should not have border (assuming 2 default tabs)
      if (tabContainers.length > 1) {
        const lastTabClasses =
          tabContainers[tabContainers.length - 1].className;
        expect(lastTabClasses).not.toContain("border-r");
      }
    });
  });

  describe("Partner Login Button", () => {
    it("should render partner login button by default", () => {
      render(<NavHeader />);

      const loginButton = screen.getByText("Partner Login").closest("button");
      expect(loginButton).toBeInTheDocument();
      expect(loginButton).toHaveClass(
        "bg-transparent",
        "text-brand-white",
        "border-2",
        "border-brand-white/30",
        "rounded-lg",
        "hidden",
        "md:flex",
        "transition-all",
        "duration-500",
        "ease-in-out",
        "hover:bg-brand-white/10"
      );
    });

    it("should render login icon in partner login button", () => {
      render(<NavHeader />);

      const loginIcon = screen.getByTestId("login-icon");
      expect(loginIcon).toBeInTheDocument();
      expect(loginIcon).toHaveAttribute("width", "16");
      expect(loginIcon).toHaveAttribute("height", "16");
    });

    it("should link to correct href", () => {
      render(<NavHeader />);

      const loginLink = screen.getByText("Partner Login").closest("a");
      expect(loginLink).toHaveAttribute("href", "#");
    });

    it("should hide partner login when showPartnerLogin is false", () => {
      render(<NavHeader showPartnerLogin={false} />);

      expect(screen.queryByText("Partner Login")).not.toBeInTheDocument();
      expect(screen.queryByTestId("login-icon")).not.toBeInTheDocument();
    });

    it("should render custom partner login text and href", () => {
      render(
        <NavHeader
          partnerLoginText="Admin Login"
          partnerLoginHref="/admin/login"
        />
      );

      expect(screen.getByText("Admin Login")).toBeInTheDocument();

      const loginLink = screen.getByText("Admin Login").closest("a");
      expect(loginLink).toHaveAttribute("href", "/admin/login");
    });
  });

  describe("Logo Section", () => {
    it("should render logo with link to home", () => {
      render(<NavHeader />);

      const logoLink = screen.getByTestId("logo").closest("a");
      expect(logoLink).toHaveAttribute("href", "/");
    });

    it("should render logo text", () => {
      render(<NavHeader />);

      const logoText = screen.getByText("for business");
      expect(logoText).toHaveClass("font-bold", "text-brand-black", "text-lg");
    });

    it("should render custom logo text", () => {
      render(<NavHeader logoText="custom text" />);

      expect(screen.getByText("custom text")).toBeInTheDocument();
      expect(screen.queryByText("for business")).not.toBeInTheDocument();
    });

    it("should have correct logo container styling", () => {
      const { container } = render(<NavHeader />);

      const logoContainer = container.querySelector(
        ".flex.gap-2.items-center.ml-2"
      );
      expect(logoContainer).toBeInTheDocument();
      expect(logoContainer).toHaveClass("ml-2", "md:ml-10");
    });
  });

  describe("Register Button", () => {
    it("should render register button with default props", () => {
      render(<NavHeader />);

      const registerButton = screen.getByText("Register").closest("button");
      expect(registerButton).toBeInTheDocument();
      expect(registerButton).toHaveClass(
        "rounded-md",
        "font-semibold",
        "text-base",
        "transition-all",
        "duration-500",
        "ease-in-out",
        "hover:bg-brand-green/90"
      );
    });

    it("should link to correct register href", () => {
      render(<NavHeader />);

      const registerLink = screen.getByText("Register").closest("a");
      expect(registerLink).toHaveAttribute("href", "/register");
    });

    it("should render custom register text and href", () => {
      render(<NavHeader registerText="Sign Up" registerHref="/signup" />);

      expect(screen.getByText("Sign Up")).toBeInTheDocument();

      const registerLink = screen.getByText("Sign Up").closest("a");
      expect(registerLink).toHaveAttribute("href", "/signup");
    });

    it("should have sm size from props", () => {
      render(<NavHeader />);

      const registerButton = screen.getByText("Register").closest("button");
      expect(registerButton).toHaveClass("btn", "sm");
    });
  });

  describe("Responsive Design", () => {
    it("should have responsive padding classes", () => {
      const { container } = render(<NavHeader />);

      const topBar = container.querySelector(
        ".absolute.top-0.w-full.h-16.bg-brand-black"
      );
      expect(topBar).toHaveClass("px-4", "md:px-20");

      const bottomBar = container.querySelector(".w-full.h-32.bg-brand-orange");
      expect(bottomBar).toHaveClass("px-6", "md:px-20");
    });

    it("should have responsive text sizes", () => {
      const { container } = render(<NavHeader />);

      const tabContainer = container.querySelector(".text-brand-white");
      expect(tabContainer).toHaveClass("text-sm", "md:text-base");
    });

    it("should have responsive logo margins", () => {
      const { container } = render(<NavHeader />);

      const logoContainer = container.querySelector(
        ".flex.gap-2.items-center.ml-2"
      );
      expect(logoContainer).toBeInTheDocument();
      expect(logoContainer).toHaveClass("ml-2", "md:ml-10");
    });

    it("should hide partner login on mobile", () => {
      render(<NavHeader />);

      const loginButton = screen.getByText("Partner Login").closest("button");
      expect(loginButton).toHaveClass("hidden", "md:flex");
    });

    it("should have responsive gap classes", () => {
      const { container } = render(<NavHeader />);

      const tabContainer = container.querySelector(
        ".flex.items-center.gap-2.md\\:gap-4"
      );
      expect(tabContainer).toBeInTheDocument();
      expect(tabContainer).toHaveClass("gap-2", "md:gap-4");

      const logoContainer = container.querySelector(
        ".flex.gap-2.items-center.ml-2"
      );
      expect(logoContainer).toHaveClass("gap-2");
    });
  });

  describe("Custom Styling", () => {
    it("should apply custom className to main container", () => {
      const customClass = "bg-red-500 border-2";
      const { container } = render(<NavHeader className={customClass} />);

      const mainContainer = container.firstChild;
      expect(mainContainer).toHaveClass("bg-red-500", "border-2");
    });

    it("should merge custom className with default classes", () => {
      const customClass = "shadow-lg";
      const { container } = render(<NavHeader className={customClass} />);

      const mainContainer = container.firstChild;
      expect(mainContainer).toHaveClass("shadow-lg", "fixed", "top-0", "z-50");
    });

    it("should handle empty className", () => {
      const { container } = render(<NavHeader className="" />);

      const mainContainer = container.firstChild;
      expect(mainContainer).toHaveClass("fixed", "top-0", "left-0", "right-0");
    });
  });

  describe("Tab Active State Logic", () => {
    it("should call isActive function for each tab", () => {
      const mockIsActive1 = jest.fn().mockReturnValue(true);
      const mockIsActive2 = jest.fn().mockReturnValue(false);

      const customTabs = [
        { label: "Tab 1", href: "/tab1", isActive: mockIsActive1 },
        { label: "Tab 2", href: "/tab2", isActive: mockIsActive2 },
      ];

      render(<NavHeader tabs={customTabs} />);

      expect(mockIsActive1).toHaveBeenCalledWith(mockPathname);
      expect(mockIsActive2).toHaveBeenCalledWith(mockPathname);
    });

    it("should handle tabs without isActive function", () => {
      const customTabs = [
        { label: "Tab 1", href: "/tab1" }, // No isActive function
        { label: "Tab 2", href: "/tab2" },
      ];

      const { container } = render(<NavHeader tabs={customTabs} />);

      // Should not show active indicator for tabs without isActive
      const activeIndicators = container.querySelectorAll(
        ".bg-brand-orange.-bottom-2"
      );
      expect(activeIndicators).toHaveLength(0);
    });

    it("should show active indicator only for active tabs", () => {
      const customTabs = [
        { label: "Active Tab", href: "/active", isActive: () => true },
        { label: "Inactive Tab", href: "/inactive", isActive: () => false },
      ];

      const { container } = render(<NavHeader tabs={customTabs} />);

      const activeIndicators = container.querySelectorAll(
        ".bg-brand-orange.-bottom-2"
      );
      expect(activeIndicators).toHaveLength(1);
    });
  });

  describe("Event Handling", () => {
    it("should handle tab link clicks", () => {
      render(<NavHeader />);

      const businessLink = screen.getByText("For business");

      // Should not throw when clicked
      expect(() => {
        fireEvent.click(businessLink);
      }).not.toThrow();
    });

    it("should handle partner login button clicks", () => {
      render(<NavHeader />);

      const loginButton = screen.getByText("Partner Login");

      // Should not throw when clicked
      expect(() => {
        fireEvent.click(loginButton);
      }).not.toThrow();
    });

    it("should handle register button clicks", () => {
      render(<NavHeader />);

      const registerButton = screen.getByText("Register");

      // Should not throw when clicked
      expect(() => {
        fireEvent.click(registerButton);
      }).not.toThrow();
    });

    it("should handle logo clicks", () => {
      render(<NavHeader />);

      const logo = screen.getByTestId("logo");

      // Should not throw when clicked
      expect(() => {
        fireEvent.click(logo);
      }).not.toThrow();
    });
  });

  describe("Accessibility", () => {
    it("should have accessible navigation structure", () => {
      render(<NavHeader />);

      const links = screen.getAllByRole("link");
      expect(links.length).toBeGreaterThan(0);

      links.forEach((link) => {
        expect(link).toHaveAttribute("href");
      });
    });

    it("should have accessible buttons", () => {
      render(<NavHeader />);

      const buttons = screen.getAllByRole("button");
      expect(buttons.length).toBeGreaterThan(0);

      buttons.forEach((button) => {
        expect(button).toBeInTheDocument();
      });
    });

    it("should have meaningful link text", () => {
      render(<NavHeader />);

      expect(screen.getByText("For business")).toBeInTheDocument();
      expect(screen.getByText("For drivers")).toBeInTheDocument();
      expect(screen.getByText("Partner Login")).toBeInTheDocument();
      expect(screen.getByText("Register")).toBeInTheDocument();
    });

    it("should have proper logo alt text", () => {
      render(<NavHeader />);

      const logo = screen.getByTestId("logo");
      expect(logo).toHaveAttribute("alt", "BMP Logo");
    });
  });

  describe("Edge Cases", () => {
    it("should handle empty tabs array", () => {
      render(<NavHeader tabs={[]} />);

      // Should still render other elements
      expect(screen.getByTestId("logo")).toBeInTheDocument();
      expect(screen.getByText("Register")).toBeInTheDocument();

      // Should not render any tabs
      expect(screen.queryByText("For business")).not.toBeInTheDocument();
      expect(screen.queryByText("For drivers")).not.toBeInTheDocument();
    });

    it("should handle single tab", () => {
      const singleTab = [{ label: "Single Tab", href: "/single" }];
      render(<NavHeader tabs={singleTab} />);

      expect(screen.getByText("Single Tab")).toBeInTheDocument();
    });

    it("should handle tabs with empty labels", () => {
      const emptyLabelTabs = [
        { label: "", href: "/empty" },
        { label: "Normal Tab", href: "/normal" },
      ];

      render(<NavHeader tabs={emptyLabelTabs} />);

      expect(screen.getByText("Normal Tab")).toBeInTheDocument();
      // Empty label should still render the link structure
      const links = screen.getAllByRole("link");
      expect(links.some((link) => link.href.includes("/empty"))).toBe(true);
    });

    it("should handle undefined props gracefully", () => {
      render(
        <NavHeader
          logoText={undefined}
          partnerLoginText={undefined}
          registerText={undefined}
        />
      );

      // Should fall back to defaults
      expect(screen.getByText("for business")).toBeInTheDocument();
      expect(screen.getByText("Partner Login")).toBeInTheDocument();
      expect(screen.getByText("Register")).toBeInTheDocument();
    });

    it("should handle very long tab labels", () => {
      const longLabelTabs = [
        {
          label: "This is a very long tab label that might cause layout issues",
          href: "/long",
        },
      ];

      render(<NavHeader tabs={longLabelTabs} />);

      expect(
        screen.getByText(
          "This is a very long tab label that might cause layout issues"
        )
      ).toBeInTheDocument();
    });

    it("should handle special characters in text props", () => {
      render(
        <NavHeader
          logoText="Business & More"
          partnerLoginText="Admin <Login>"
          registerText="Sign Up!"
        />
      );

      expect(screen.getByText("Business & More")).toBeInTheDocument();
      expect(screen.getByText("Admin <Login>")).toBeInTheDocument();
      expect(screen.getByText("Sign Up!")).toBeInTheDocument();
    });
  });

  describe("Integration Testing", () => {
    it("should work with all custom props together", () => {
      const customTabs = [
        { label: "Home", href: "/home", isActive: () => true },
        { label: "Contact", href: "/contact", isActive: () => false },
      ];

      const customProps = {
        tabs: customTabs,
        logoText: "Custom Business",
        partnerLoginText: "Staff Login",
        partnerLoginHref: "/staff",
        registerText: "Join Now",
        registerHref: "/join",
        showPartnerLogin: true,
        className: "custom-nav-class",
      };

      const { container } = render(<NavHeader {...customProps} />);

      // Verify all custom props are applied
      expect(screen.getByText("Home")).toBeInTheDocument();
      expect(screen.getByText("Contact")).toBeInTheDocument();
      expect(screen.getByText("Custom Business")).toBeInTheDocument();
      expect(screen.getByText("Staff Login")).toBeInTheDocument();
      expect(screen.getByText("Join Now")).toBeInTheDocument();

      const staffLoginLink = screen.getByText("Staff Login").closest("a");
      expect(staffLoginLink).toHaveAttribute("href", "/staff");

      const joinLink = screen.getByText("Join Now").closest("a");
      expect(joinLink).toHaveAttribute("href", "/join");

      const mainContainer = container.firstChild;
      expect(mainContainer).toHaveClass("custom-nav-class");
    });

    it("should maintain proper z-index layering", () => {
      const { container } = render(<NavHeader />);

      const mainContainer = container.firstChild;
      const topBar = container.querySelector(
        ".absolute.top-0.w-full.h-16.bg-brand-black"
      );
      const bottomBar = container.querySelector(".w-full.h-32.bg-brand-orange");

      expect(mainContainer).toHaveClass("z-50");
      expect(topBar).toHaveClass("z-30");
      expect(bottomBar).toHaveClass("z-20");
    });

    it("should handle component composition correctly", () => {
      render(<NavHeader />);

      // Logo should be inside a link
      const logo = screen.getByTestId("logo");
      const logoLink = logo.closest("a");
      expect(logoLink).toHaveAttribute("href", "/");

      // Buttons should be inside links
      const loginButton = screen.getByText("Partner Login");
      const loginLink = loginButton.closest("a");
      expect(loginLink).toHaveAttribute("href", "#");

      const registerButton = screen.getByText("Register");
      const registerLink = registerButton.closest("a");
      expect(registerLink).toHaveAttribute("href", "/register");
    });
  });
});
