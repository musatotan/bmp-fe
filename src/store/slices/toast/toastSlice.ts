import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { ToastItem } from "../../types";

interface ToastState {
  queue: ToastItem[];
  currentToast: ToastItem | null;
  isVisible: boolean;
  autoHideTimeout: number; // Default timeout in ms
}

const initialState: ToastState = {
  queue: [],
  currentToast: null,
  isVisible: false,
  autoHideTimeout: 5000, // 5 seconds default
};

const toastSlice = createSlice({
  name: "toast",
  initialState,
  reducers: {
    enqueueToast: (
      state,
      action: PayloadAction<Omit<ToastItem, "id" | "timestamp">>
    ) => {
      const newToast: ToastItem = {
        ...action.payload,
        id: `toast_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        timestamp: Date.now(),
      };

      state.queue.push(newToast);

      // If no toast is currently showing, show this one immediately
      if (!state.currentToast) {
        state.currentToast = newToast;
        state.isVisible = true;
      }
    },

    dequeueToast: (state) => {
      // Remove the current toast from queue
      state.queue = state.queue.filter(
        (toast) => toast.id !== state.currentToast?.id
      );

      // Show next toast in queue if available
      if (state.queue.length > 0) {
        state.currentToast = state.queue[0];
        state.isVisible = true;
      } else {
        state.currentToast = null;
        state.isVisible = false;
      }
    },

    hideToast: (state) => {
      state.isVisible = false;
      // Keep the current toast reference for exit animations
    },

    removeToast: (state, action: PayloadAction<string>) => {
      const toastId = action.payload;

      // Remove from queue
      state.queue = state.queue.filter((toast) => toast.id !== toastId);

      // If removing current toast, proceed to next
      if (state.currentToast?.id === toastId) {
        if (state.queue.length > 0) {
          state.currentToast = state.queue[0];
        } else {
          state.currentToast = null;
          state.isVisible = false;
        }
      }
    },

    clearAllToasts: (state) => {
      state.queue = [];
      state.currentToast = null;
      state.isVisible = false;
    },

    setAutoHideTimeout: (state, action: PayloadAction<number>) => {
      state.autoHideTimeout = action.payload;
    },
  },
});

export const {
  enqueueToast,
  dequeueToast,
  hideToast,
  removeToast,
  clearAllToasts,
  setAutoHideTimeout,
} = toastSlice.actions;

export default toastSlice.reducer;
