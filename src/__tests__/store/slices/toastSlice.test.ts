/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { configureStore } from "@reduxjs/toolkit";
import toastReducer, {
  enqueueToast,
  dequeueToast,
  hideToast,
  removeToast,
  clearAllToasts,
  setAutoHideTimeout,
} from "@/store/slices/toast/toastSlice";

describe("toastSlice", () => {
  let store;

  const initialState = {
    queue: [],
    currentToast: null,
    isVisible: false,
    autoHideTimeout: 5000,
  };

  beforeEach(() => {
    // Create fresh store for each test
    store = configureStore({
      reducer: {
        toast: toastReducer,
      },
    });
  });

  describe("Initial State", () => {
    it("should return the initial state", () => {
      const state = store.getState().toast;
      expect(state).toEqual(initialState);
    });

    it("should have correct default values", () => {
      const state = store.getState().toast;

      expect(state.queue).toEqual([]);
      expect(state.currentToast).toBeNull();
      expect(state.isVisible).toBe(false);
      expect(state.autoHideTimeout).toBe(5000);
    });

    it("should have empty queue initially", () => {
      const state = store.getState().toast;
      expect(Array.isArray(state.queue)).toBe(true);
      expect(state.queue).toHaveLength(0);
    });
  });

  describe("enqueueToast Action", () => {
    const mockToastPayload = {
      variant: "success" as const,
      title: "Success!",
      description: "Operation completed successfully",
      duration: 3000,
    };

    it("should add toast to queue", () => {
      store.dispatch(enqueueToast(mockToastPayload));
      const state = store.getState().toast;

      expect(state.queue).toHaveLength(1);
      expect(state.queue[0]).toMatchObject(mockToastPayload);
    });

    it("should generate unique ID for toast", () => {
      store.dispatch(enqueueToast(mockToastPayload));
      store.dispatch(enqueueToast(mockToastPayload));

      const state = store.getState().toast;

      expect(state.queue).toHaveLength(2);
      expect(state.queue[0].id).toBeDefined();
      expect(state.queue[1].id).toBeDefined();
      expect(state.queue[0].id).not.toBe(state.queue[1].id);
    });

    it("should generate timestamp for toast", () => {
      const beforeTime = Date.now();

      store.dispatch(enqueueToast(mockToastPayload));
      const state = store.getState().toast;

      expect(state.queue[0].timestamp).toBeGreaterThanOrEqual(beforeTime);
      expect(state.queue[0].timestamp).toBeLessThanOrEqual(Date.now());
    });

    it("should show first toast immediately", () => {
      store.dispatch(enqueueToast(mockToastPayload));
      const state = store.getState().toast;

      expect(state.currentToast).toEqual(state.queue[0]);
      expect(state.isVisible).toBe(true);
    });

    it("should queue additional toasts without showing immediately", () => {
      const toast1 = { ...mockToastPayload, title: "Toast 1" };
      const toast2 = { ...mockToastPayload, title: "Toast 2" };

      store.dispatch(enqueueToast(toast1));
      store.dispatch(enqueueToast(toast2));

      const state = store.getState().toast;

      expect(state.queue).toHaveLength(2);
      expect(state.currentToast?.title).toBe("Toast 1"); // Still showing first
      expect(state.queue[1].title).toBe("Toast 2"); // Second is queued
    });

    it("should handle different toast variants", () => {
      const variants = ["success", "error", "warning", "info"] as const;

      variants.forEach((variant) => {
        store.dispatch(
          enqueueToast({
            variant,
            title: `${variant} toast`,
            description: `A ${variant} message`,
          })
        );
      });

      const state = store.getState().toast;

      expect(state.queue).toHaveLength(4);
      variants.forEach((variant, index) => {
        expect(state.queue[index].variant).toBe(variant);
        expect(state.queue[index].title).toBe(`${variant} toast`);
      });
    });

    it("should handle toast without duration", () => {
      const toastWithoutDuration = {
        variant: "info" as const,
        title: "No duration",
        description: "This toast has no duration set",
      };

      store.dispatch(enqueueToast(toastWithoutDuration));
      const state = store.getState().toast;

      expect(state.queue[0].duration).toBeUndefined();
    });

    it("should handle toast with custom duration", () => {
      const customDuration = 10000;
      const toastWithDuration = {
        ...mockToastPayload,
        duration: customDuration,
      };

      store.dispatch(enqueueToast(toastWithDuration));
      const state = store.getState().toast;

      expect(state.queue[0].duration).toBe(customDuration);
    });

    it("should maintain queue order (FIFO)", () => {
      const toasts = [
        { ...mockToastPayload, title: "First" },
        { ...mockToastPayload, title: "Second" },
        { ...mockToastPayload, title: "Third" },
      ];

      toasts.forEach((toast) => {
        store.dispatch(enqueueToast(toast));
      });

      const state = store.getState().toast;

      expect(state.queue[0].title).toBe("First");
      expect(state.queue[1].title).toBe("Second");
      expect(state.queue[2].title).toBe("Third");
    });
  });

  describe("dequeueToast Action", () => {
    beforeEach(() => {
      // Add some toasts for testing
      store.dispatch(
        enqueueToast({
          variant: "success",
          title: "Toast 1",
          description: "First toast",
        })
      );
      store.dispatch(
        enqueueToast({
          variant: "info",
          title: "Toast 2",
          description: "Second toast",
        })
      );
      store.dispatch(
        enqueueToast({
          variant: "warning",
          title: "Toast 3",
          description: "Third toast",
        })
      );
    });

    it("should remove current toast from queue", () => {
      const stateBefore = store.getState().toast;
      const currentToastId = stateBefore.currentToast?.id;

      store.dispatch(dequeueToast());
      const stateAfter = store.getState().toast;

      expect(stateAfter.queue).toHaveLength(2);
      expect(
        stateAfter.queue.find((t) => t.id === currentToastId)
      ).toBeUndefined();
    });

    it("should show next toast in queue", () => {
      const stateBefore = store.getState().toast;
      const nextToast = stateBefore.queue[1];

      store.dispatch(dequeueToast());
      const stateAfter = store.getState().toast;

      expect(stateAfter.currentToast?.id).toBe(nextToast.id);
      expect(stateAfter.isVisible).toBe(true);
    });

    it("should clear current toast when queue is empty", () => {
      // Remove all toasts one by one
      store.dispatch(dequeueToast()); // Remove first
      store.dispatch(dequeueToast()); // Remove second
      store.dispatch(dequeueToast()); // Remove third

      const state = store.getState().toast;

      expect(state.queue).toHaveLength(0);
      expect(state.currentToast).toBeNull();
      expect(state.isVisible).toBe(false);
    });

    it("should maintain visibility when more toasts are queued", () => {
      store.dispatch(dequeueToast());
      const state = store.getState().toast;

      expect(state.isVisible).toBe(true);
      expect(state.currentToast).not.toBeNull();
    });

    it("should handle dequeue when no current toast", () => {
      // Clear everything first
      store.dispatch(clearAllToasts());

      // Try to dequeue from empty state
      expect(() => {
        store.dispatch(dequeueToast());
      }).not.toThrow();

      const state = store.getState().toast;
      expect(state.queue).toHaveLength(0);
      expect(state.currentToast).toBeNull();
    });
  });

  describe("hideToast Action", () => {
    beforeEach(() => {
      store.dispatch(
        enqueueToast({
          variant: "success",
          title: "Test Toast",
          description: "For hiding test",
        })
      );
    });

    it("should set isVisible to false", () => {
      expect(store.getState().toast.isVisible).toBe(true);

      store.dispatch(hideToast());
      const state = store.getState().toast;

      expect(state.isVisible).toBe(false);
    });

    it("should keep current toast reference", () => {
      const stateBefore = store.getState().toast;
      const currentToast = stateBefore.currentToast;

      store.dispatch(hideToast());
      const stateAfter = store.getState().toast;

      expect(stateAfter.currentToast).toBe(currentToast);
    });

    it("should not affect queue", () => {
      store.dispatch(
        enqueueToast({
          variant: "info",
          title: "Second Toast",
          description: "Should remain in queue",
        })
      );

      const queueBefore = store.getState().toast.queue;

      store.dispatch(hideToast());
      const queueAfter = store.getState().toast.queue;

      expect(queueAfter).toEqual(queueBefore);
    });

    it("should work when already hidden", () => {
      store.dispatch(hideToast());
      expect(store.getState().toast.isVisible).toBe(false);

      store.dispatch(hideToast());
      const state = store.getState().toast;

      expect(state.isVisible).toBe(false);
    });
  });

  describe("removeToast Action", () => {
    let toastIds: string[];

    beforeEach(() => {
      // Add multiple toasts and capture their IDs
      const toasts = [
        { variant: "success", title: "Toast 1", description: "First" },
        { variant: "error", title: "Toast 2", description: "Second" },
        { variant: "warning", title: "Toast 3", description: "Third" },
      ] as const;

      toasts.forEach((toast) => {
        store.dispatch(enqueueToast(toast));
      });

      toastIds = store.getState().toast.queue.map((t) => t.id);
    });

    it("should remove specific toast from queue", () => {
      const toastIdToRemove = toastIds[1]; // Remove second toast

      store.dispatch(removeToast(toastIdToRemove));
      const state = store.getState().toast;

      expect(state.queue).toHaveLength(2);
      expect(state.queue.find((t) => t.id === toastIdToRemove)).toBeUndefined();
      expect(state.queue.find((t) => t.id === toastIds[0])).toBeDefined();
      expect(state.queue.find((t) => t.id === toastIds[2])).toBeDefined();
    });

    it("should advance to next toast when removing current toast", () => {
      const currentToastId = toastIds[0];
      const nextToastId = toastIds[1];

      store.dispatch(removeToast(currentToastId));
      const state = store.getState().toast;

      expect(state.currentToast?.id).toBe(nextToastId);
      expect(state.isVisible).toBe(true);
    });

    it("should clear current toast when removing last toast", () => {
      // Remove all but current toast
      store.dispatch(removeToast(toastIds[1]));
      store.dispatch(removeToast(toastIds[2]));

      // Remove current toast
      store.dispatch(removeToast(toastIds[0]));
      const state = store.getState().toast;

      expect(state.queue).toHaveLength(0);
      expect(state.currentToast).toBeNull();
      expect(state.isVisible).toBe(false);
    });

    it("should not affect state when removing non-existent toast", () => {
      const stateBefore = store.getState().toast;

      store.dispatch(removeToast("non-existent-id"));
      const stateAfter = store.getState().toast;

      expect(stateAfter.queue).toHaveLength(stateBefore.queue.length);
      expect(stateAfter.currentToast).toBe(stateBefore.currentToast);
    });

    it("should handle removing toast by invalid ID gracefully", () => {
      expect(() => {
        store.dispatch(removeToast(""));
        store.dispatch(removeToast(null));
        store.dispatch(removeToast(undefined));
      }).not.toThrow();
    });
  });

  describe("clearAllToasts Action", () => {
    beforeEach(() => {
      // Add multiple toasts
      const toasts = [
        { variant: "success", title: "Toast 1", description: "First" },
        { variant: "error", title: "Toast 2", description: "Second" },
        { variant: "info", title: "Toast 3", description: "Third" },
      ] as const;

      toasts.forEach((toast) => {
        store.dispatch(enqueueToast(toast));
      });
    });

    it("should clear all toasts from queue", () => {
      expect(store.getState().toast.queue).toHaveLength(3);

      store.dispatch(clearAllToasts());
      const state = store.getState().toast;

      expect(state.queue).toEqual([]);
    });

    it("should clear current toast", () => {
      expect(store.getState().toast.currentToast).not.toBeNull();

      store.dispatch(clearAllToasts());
      const state = store.getState().toast;

      expect(state.currentToast).toBeNull();
    });

    it("should set visibility to false", () => {
      expect(store.getState().toast.isVisible).toBe(true);

      store.dispatch(clearAllToasts());
      const state = store.getState().toast;

      expect(state.isVisible).toBe(false);
    });

    it("should preserve autoHideTimeout setting", () => {
      const customTimeout = 8000;
      store.dispatch(setAutoHideTimeout(customTimeout));

      store.dispatch(clearAllToasts());
      const state = store.getState().toast;

      expect(state.autoHideTimeout).toBe(customTimeout);
    });

    it("should work when queue is already empty", () => {
      store.dispatch(clearAllToasts());
      expect(store.getState().toast.queue).toHaveLength(0);

      store.dispatch(clearAllToasts());
      const state = store.getState().toast;

      expect(state.queue).toEqual([]);
      expect(state.currentToast).toBeNull();
      expect(state.isVisible).toBe(false);
    });
  });

  describe("setAutoHideTimeout Action", () => {
    it("should update autoHideTimeout value", () => {
      const newTimeout = 10000;

      store.dispatch(setAutoHideTimeout(newTimeout));
      const state = store.getState().toast;

      expect(state.autoHideTimeout).toBe(newTimeout);
    });

    it("should handle zero timeout", () => {
      store.dispatch(setAutoHideTimeout(0));
      const state = store.getState().toast;

      expect(state.autoHideTimeout).toBe(0);
    });

    it("should handle negative timeout", () => {
      store.dispatch(setAutoHideTimeout(-1000));
      const state = store.getState().toast;

      expect(state.autoHideTimeout).toBe(-1000);
    });

    it("should handle very large timeout values", () => {
      const largeTimeout = Number.MAX_SAFE_INTEGER;

      store.dispatch(setAutoHideTimeout(largeTimeout));
      const state = store.getState().toast;

      expect(state.autoHideTimeout).toBe(largeTimeout);
    });

    it("should not affect other state properties", () => {
      store.dispatch(
        enqueueToast({
          variant: "success",
          title: "Test",
          description: "Should not be affected",
        })
      );

      const stateBefore = store.getState().toast;

      store.dispatch(setAutoHideTimeout(7000));
      const stateAfter = store.getState().toast;

      expect(stateAfter.queue).toEqual(stateBefore.queue);
      expect(stateAfter.currentToast).toBe(stateBefore.currentToast);
      expect(stateAfter.isVisible).toBe(stateBefore.isVisible);
      expect(stateAfter.autoHideTimeout).toBe(7000);
    });
  });

  describe("Complex Toast Scenarios", () => {
    it("should handle rapid enqueue and dequeue operations", () => {
      // Rapidly add toasts
      for (let i = 0; i < 5; i++) {
        store.dispatch(
          enqueueToast({
            variant: "info",
            title: `Rapid Toast ${i}`,
            description: `Message ${i}`,
          })
        );
      }

      expect(store.getState().toast.queue).toHaveLength(5);

      // Rapidly remove toasts
      for (let i = 0; i < 3; i++) {
        store.dispatch(dequeueToast());
      }

      const state = store.getState().toast;

      expect(state.queue).toHaveLength(2);
      expect(state.currentToast?.title).toBe("Rapid Toast 3");
    });

    it("should handle mixed operations (enqueue, remove, hide)", () => {
      // Add initial toasts
      store.dispatch(
        enqueueToast({
          variant: "success",
          title: "First",
          description: "Initial toast",
        })
      );
      store.dispatch(
        enqueueToast({
          variant: "error",
          title: "Second",
          description: "Error toast",
        })
      );

      const secondToastId = store.getState().toast.queue[1].id;

      // Hide current toast
      store.dispatch(hideToast());
      expect(store.getState().toast.isVisible).toBe(false);

      // Remove specific toast
      store.dispatch(removeToast(secondToastId));

      // Enqueue new toast
      store.dispatch(
        enqueueToast({
          variant: "warning",
          title: "Third",
          description: "Warning toast",
        })
      );

      const state = store.getState().toast;

      expect(state.queue).toHaveLength(2);
      expect(state.queue.find((t) => t.title === "Second")).toBeUndefined();
      expect(state.queue.find((t) => t.title === "Third")).toBeDefined();
    });

    it("should maintain toast properties through queue operations", () => {
      const originalToast = {
        variant: "error" as const,
        title: "Error Toast",
        description: "This is an error message",
        duration: 8000,
      };

      store.dispatch(enqueueToast(originalToast));
      store.dispatch(
        enqueueToast({
          variant: "info",
          title: "Info Toast",
          description: "Info message",
        })
      );

      // Dequeue first toast, info toast should become current
      store.dispatch(dequeueToast());
      const state = store.getState().toast;

      expect(state.currentToast?.variant).toBe("info");
      expect(state.currentToast?.title).toBe("Info Toast");
      expect(state.currentToast?.description).toBe("Info message");
      expect(state.currentToast?.duration).toBeUndefined();
    });
  });

  describe("Toast ID Generation", () => {
    it("should generate unique IDs for concurrent toasts", () => {
      const ids = new Set();

      // Generate many toasts quickly
      for (let i = 0; i < 100; i++) {
        store.dispatch(
          enqueueToast({
            variant: "info",
            title: `Toast ${i}`,
            description: `Message ${i}`,
          })
        );
      }

      const state = store.getState().toast;

      state.queue.forEach((toast) => {
        expect(ids.has(toast.id)).toBe(false); // Should be unique
        ids.add(toast.id);
      });

      expect(ids.size).toBe(100);
    });

    it("should generate IDs with correct format", () => {
      store.dispatch(
        enqueueToast({
          variant: "success",
          title: "Format Test",
          description: "Testing ID format",
        })
      );

      const state = store.getState().toast;
      const toast = state.queue[0];

      expect(toast.id).toMatch(/^toast_\d+_[a-z0-9]+$/);
    });
  });

  describe("State Immutability", () => {
    it("should not mutate original state", () => {
      const originalState = store.getState().toast;

      store.dispatch(
        enqueueToast({
          variant: "success",
          title: "Immutability Test",
          description: "Testing state mutation",
        })
      );

      const newState = store.getState().toast;

      expect(originalState).not.toBe(newState);
      expect(originalState.queue).toHaveLength(0);
      expect(newState.queue).toHaveLength(1);
    });

    it("should not mutate queue array", () => {
      store.dispatch(
        enqueueToast({
          variant: "info",
          title: "First",
          description: "First toast",
        })
      );

      const firstQueue = store.getState().toast.queue;

      store.dispatch(
        enqueueToast({
          variant: "warning",
          title: "Second",
          description: "Second toast",
        })
      );

      const secondQueue = store.getState().toast.queue;

      expect(firstQueue).not.toBe(secondQueue);
      expect(firstQueue).toHaveLength(1);
      expect(secondQueue).toHaveLength(2);
    });
  });

  describe("Edge Cases", () => {
    it("should handle empty toast title and description", () => {
      store.dispatch(
        enqueueToast({
          variant: "info",
          title: "",
          description: "",
        })
      );

      const state = store.getState().toast;

      expect(state.queue[0].title).toBe("");
      expect(state.queue[0].description).toBe("");
    });

    it("should handle very long toast content", () => {
      const longTitle = "a".repeat(1000);
      const longDescription = "b".repeat(5000);

      store.dispatch(
        enqueueToast({
          variant: "warning",
          title: longTitle,
          description: longDescription,
        })
      );

      const state = store.getState().toast;

      expect(state.queue[0].title).toBe(longTitle);
      expect(state.queue[0].description).toBe(longDescription);
    });

    it("should handle special characters in content", () => {
      const specialTitle = "🎉 Success! @#$%^&*(){}[]";
      const specialDescription =
        "Line 1\nLine 2\tTabbed\r\nWindows line ending";

      store.dispatch(
        enqueueToast({
          variant: "success",
          title: specialTitle,
          description: specialDescription,
        })
      );

      const state = store.getState().toast;

      expect(state.queue[0].title).toBe(specialTitle);
      expect(state.queue[0].description).toBe(specialDescription);
    });

    it("should handle maximum safe integer durations", () => {
      const maxDuration = Number.MAX_SAFE_INTEGER;

      store.dispatch(
        enqueueToast({
          variant: "info",
          title: "Max Duration",
          description: "Testing maximum duration",
          duration: maxDuration,
        })
      );

      const state = store.getState().toast;

      expect(state.queue[0].duration).toBe(maxDuration);
    });
  });
});
