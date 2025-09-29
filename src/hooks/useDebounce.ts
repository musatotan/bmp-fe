import { useState, useEffect } from "react";

/**
 * Custom hook for debouncing values
 *
 * @param value - The value to debounce
 * @param delay - Delay in milliseconds (default: 300)
 * @returns Object with debouncedValue and isPending state
 */
export const useDebounce = <T>(value: T, delay: number = 300) => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  const [isPending, setIsPending] = useState(false);

  useEffect(() => {
    // Set pending immediately when value changes
    setIsPending(true);

    const timer = setTimeout(() => {
      setDebouncedValue(value);
      setIsPending(false);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return {
    debouncedValue,
    isPending,
  };
};
