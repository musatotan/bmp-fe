import { useEffect, useRef } from "react";

interface UseAutoScrollOptions {
  offset?: number;
  delay?: number;
  behavior?: ScrollBehavior;
}

/**
 * Custom hook for auto-scrolling to focused inputs within a container
 *
 * @param options - Configuration options
 * @param options.offset - Extra space above the input (default: 100px)
 * @param options.delay - Delay before scrolling for mobile keyboard (default: 300ms)
 * @param options.behavior - Scroll behavior (default: 'smooth')
 * @returns Ref to attach to the container element
 */
export const useAutoScroll = <T extends HTMLElement = HTMLDivElement>(
  options: UseAutoScrollOptions = {}
) => {
  const { offset = 100, delay = 300, behavior = "smooth" } = options;

  const containerRef = useRef<T>(null);

  useEffect(() => {
    const handleFocus = (event: FocusEvent) => {
      const target = event.target as HTMLElement;

      // Check if the focused element is an input within our container
      if (
        containerRef.current &&
        containerRef.current.contains(target) &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        // Wait for potential keyboard to appear on mobile
        setTimeout(() => {
          const rect = target.getBoundingClientRect();

          // Calculate the desired scroll position
          const scrollTop = window.pageYOffset + rect.top - offset;

          // Smooth scroll to the input
          window.scrollTo({
            top: Math.max(0, scrollTop),
            behavior,
          });
        }, delay);
      }
    };

    // Add event listener
    document.addEventListener("focusin", handleFocus);

    // Cleanup
    return () => {
      document.removeEventListener("focusin", handleFocus);
    };
  }, [offset, delay, behavior]);

  return containerRef;
};
