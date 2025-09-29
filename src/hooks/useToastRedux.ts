import { useCallback, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  enqueueToast,
  dequeueToast,
  hideToast,
  clearAllToasts,
} from "@/store/slices/toast";
import type { ToastItem } from "@/store/types";

interface UseToastReturn {
  toast: ToastItem | null;
  isVisible: boolean;
  showToast: (options: Omit<ToastItem, "id" | "timestamp">) => void;
  hideToast: () => void;
  showSuccess: (title: string, description: string) => void;
  showError: (title: string, description: string) => void;
  showInfo: (title: string, description: string) => void;
  showWarning: (title: string, description: string) => void;
  clearAll: () => void;
}

export const useToastRedux = (): UseToastReturn => {
  const dispatch = useAppDispatch();
  const { currentToast, isVisible, autoHideTimeout } = useAppSelector(
    (state) => state.toast
  );

  // Auto-hide toast after timeout
  useEffect(() => {
    if (isVisible && currentToast) {
      const timeout = setTimeout(() => {
        dispatch(hideToast());
        // Dequeue after hide animation
        setTimeout(() => dispatch(dequeueToast()), 300);
      }, currentToast.duration || autoHideTimeout);

      return () => clearTimeout(timeout);
    }
  }, [isVisible, currentToast, autoHideTimeout, dispatch]);

  // Handlers
  const showToast = useCallback(
    (options: Omit<ToastItem, "id" | "timestamp">) => {
      dispatch(enqueueToast(options));
    },
    [dispatch]
  );

  const hideToastHandler = useCallback(() => {
    dispatch(hideToast());
  }, [dispatch]);

  const showSuccess = useCallback(
    (title: string, description: string) => {
      dispatch(enqueueToast({ variant: "success", title, description }));
    },
    [dispatch]
  );

  const showError = useCallback(
    (title: string, description: string) => {
      dispatch(enqueueToast({ variant: "error", title, description }));
    },
    [dispatch]
  );

  const showInfo = useCallback(
    (title: string, description: string) => {
      dispatch(enqueueToast({ variant: "info", title, description }));
    },
    [dispatch]
  );

  const showWarning = useCallback(
    (title: string, description: string) => {
      dispatch(enqueueToast({ variant: "warning", title, description }));
    },
    [dispatch]
  );

  const clearAll = useCallback(() => {
    dispatch(clearAllToasts());
  }, [dispatch]);

  return {
    toast: currentToast,
    isVisible,
    showToast,
    hideToast: hideToastHandler,
    showSuccess,
    showError,
    showInfo,
    showWarning,
    clearAll,
  };
};
