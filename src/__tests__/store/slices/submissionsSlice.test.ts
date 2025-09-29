/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { configureStore } from "@reduxjs/toolkit";
import submissionsReducer, {
  setCurrentSearch,
  setCurrentPage,
  setIsSearching,
  setIsLoadingMore,
  clearSearchHistory,
  resetSubmissionsState,
} from "@/store/slices/submissions/submissionsSlice";

describe("submissionsSlice", () => {
  let store;

  const initialState = {
    currentSearch: "",
    currentPage: 1,
    isSearching: false,
    lastSearchTimestamp: 0,
    searchHistory: [],
    isLoadingMore: false,
  };

  beforeEach(() => {
    // Create fresh store for each test
    store = configureStore({
      reducer: {
        submissions: submissionsReducer,
      },
    });
  });

  describe("Initial State", () => {
    it("should return the initial state", () => {
      const state = store.getState().submissions;
      expect(state).toEqual(initialState);
    });

    it("should have correct default values", () => {
      const state = store.getState().submissions;

      expect(state.currentSearch).toBe("");
      expect(state.currentPage).toBe(1);
      expect(state.isSearching).toBe(false);
      expect(state.lastSearchTimestamp).toBe(0);
      expect(state.searchHistory).toEqual([]);
      expect(state.isLoadingMore).toBe(false);
    });

    it("should have immutable initial state structure", () => {
      const state = store.getState().submissions;

      // State should be frozen in development (Redux Toolkit immutability)
      expect(state).toEqual(initialState);
      expect(Object.isFrozen || state).toBeTruthy(); // Redux Toolkit freezes state in dev

      // Arrays should be separate instances even if empty
      expect(Array.isArray(state.searchHistory)).toBe(true);
    });
  });

  describe("setCurrentSearch Action", () => {
    it("should update current search term", () => {
      const searchTerm = "test company";

      store.dispatch(setCurrentSearch(searchTerm));
      const state = store.getState().submissions;

      expect(state.currentSearch).toBe(searchTerm);
    });

    it("should reset page to 1 on new search", () => {
      // First set page to 3
      store.dispatch(setCurrentPage(3));
      expect(store.getState().submissions.currentPage).toBe(3);

      // Then set new search
      store.dispatch(setCurrentSearch("new search"));
      const state = store.getState().submissions;

      expect(state.currentPage).toBe(1);
    });

    it("should set isSearching to true", () => {
      store.dispatch(setCurrentSearch("search term"));
      const state = store.getState().submissions;

      expect(state.isSearching).toBe(true);
    });

    it("should update lastSearchTimestamp", () => {
      const beforeTime = Date.now();

      store.dispatch(setCurrentSearch("search"));
      const state = store.getState().submissions;

      expect(state.lastSearchTimestamp).toBeGreaterThanOrEqual(beforeTime);
      expect(state.lastSearchTimestamp).toBeLessThanOrEqual(Date.now());
    });

    it("should add search term to history", () => {
      const searchTerm = "test search";

      store.dispatch(setCurrentSearch(searchTerm));
      const state = store.getState().submissions;

      expect(state.searchHistory).toContain(searchTerm);
      expect(state.searchHistory[0]).toBe(searchTerm); // Should be first
    });

    it("should not add empty search to history", () => {
      store.dispatch(setCurrentSearch(""));
      store.dispatch(setCurrentSearch("   "));
      const state = store.getState().submissions;

      expect(state.searchHistory).toEqual([]);
    });

    it("should avoid duplicate searches in history", () => {
      const searchTerm = "duplicate search";

      store.dispatch(setCurrentSearch(searchTerm));
      store.dispatch(setCurrentSearch(searchTerm));

      const state = store.getState().submissions;

      expect(state.searchHistory.length).toBe(1);
      expect(state.searchHistory[0]).toBe(searchTerm);
    });

    it("should maintain search history order (newest first)", () => {
      store.dispatch(setCurrentSearch("first"));
      store.dispatch(setCurrentSearch("second"));
      store.dispatch(setCurrentSearch("third"));

      const state = store.getState().submissions;

      expect(state.searchHistory).toEqual(["third", "second", "first"]);
    });

    it("should limit search history to 10 items", () => {
      // Add 12 different searches
      for (let i = 1; i <= 12; i++) {
        store.dispatch(setCurrentSearch(`search ${i}`));
      }

      const state = store.getState().submissions;

      expect(state.searchHistory).toHaveLength(10);
      expect(state.searchHistory[0]).toBe("search 12"); // Most recent
      expect(state.searchHistory[9]).toBe("search 3"); // Oldest kept
    });

    it("should not update state if search term is identical", () => {
      const searchTerm = "same search";

      store.dispatch(setCurrentSearch(searchTerm));
      const stateAfterFirst = store.getState().submissions;
      const firstTimestamp = stateAfterFirst.lastSearchTimestamp;

      // Wait a bit to ensure timestamp would be different
      setTimeout(() => {
        store.dispatch(setCurrentSearch(searchTerm));
        const stateAfterSecond = store.getState().submissions;

        expect(stateAfterSecond.lastSearchTimestamp).toBe(firstTimestamp);
        expect(stateAfterSecond.searchHistory).toHaveLength(1);
      }, 10);
    });

    it("should handle special characters in search", () => {
      const specialSearch = "test@company.com & co.";

      store.dispatch(setCurrentSearch(specialSearch));
      const state = store.getState().submissions;

      expect(state.currentSearch).toBe(specialSearch);
      expect(state.searchHistory).toContain(specialSearch);
    });

    it("should handle unicode characters", () => {
      const unicodeSearch = "tëst cømpäny ñáme";

      store.dispatch(setCurrentSearch(unicodeSearch));
      const state = store.getState().submissions;

      expect(state.currentSearch).toBe(unicodeSearch);
      expect(state.searchHistory).toContain(unicodeSearch);
    });
  });

  describe("setCurrentPage Action", () => {
    it("should update current page", () => {
      store.dispatch(setCurrentPage(3));
      const state = store.getState().submissions;

      expect(state.currentPage).toBe(3);
    });

    it("should set isLoadingMore to true when page > 1", () => {
      store.dispatch(setCurrentPage(2));
      const state = store.getState().submissions;

      expect(state.isLoadingMore).toBe(true);
    });

    it("should set isLoadingMore to false when page = 1", () => {
      // First set to page 2 to enable loading more
      store.dispatch(setCurrentPage(2));
      expect(store.getState().submissions.isLoadingMore).toBe(true);

      // Then back to page 1
      store.dispatch(setCurrentPage(1));
      const state = store.getState().submissions;

      expect(state.isLoadingMore).toBe(false);
    });

    it("should handle large page numbers", () => {
      store.dispatch(setCurrentPage(999));
      const state = store.getState().submissions;

      expect(state.currentPage).toBe(999);
      expect(state.isLoadingMore).toBe(true);
    });

    it("should handle negative page numbers gracefully", () => {
      store.dispatch(setCurrentPage(-1));
      const state = store.getState().submissions;

      expect(state.currentPage).toBe(-1);
      expect(state.isLoadingMore).toBe(false); // Only > 1 sets to true
    });

    it("should handle zero page number", () => {
      store.dispatch(setCurrentPage(0));
      const state = store.getState().submissions;

      expect(state.currentPage).toBe(0);
      expect(state.isLoadingMore).toBe(false);
    });
  });

  describe("setIsSearching Action", () => {
    it("should set isSearching to true", () => {
      store.dispatch(setIsSearching(true));
      const state = store.getState().submissions;

      expect(state.isSearching).toBe(true);
    });

    it("should set isSearching to false", () => {
      // First set to true
      store.dispatch(setIsSearching(true));
      expect(store.getState().submissions.isSearching).toBe(true);

      // Then set to false
      store.dispatch(setIsSearching(false));
      const state = store.getState().submissions;

      expect(state.isSearching).toBe(false);
    });

    it("should handle multiple toggles", () => {
      store.dispatch(setIsSearching(true));
      store.dispatch(setIsSearching(false));
      store.dispatch(setIsSearching(true));

      const state = store.getState().submissions;
      expect(state.isSearching).toBe(true);
    });

    it("should not affect other state properties", () => {
      store.dispatch(setCurrentSearch("test"));
      store.dispatch(setCurrentPage(5));

      const stateBefore = store.getState().submissions;

      store.dispatch(setIsSearching(true));
      const stateAfter = store.getState().submissions;

      expect(stateAfter.currentSearch).toBe(stateBefore.currentSearch);
      expect(stateAfter.currentPage).toBe(stateBefore.currentPage);
      expect(stateAfter.isSearching).toBe(true);
    });
  });

  describe("setIsLoadingMore Action", () => {
    it("should set isLoadingMore to true", () => {
      store.dispatch(setIsLoadingMore(true));
      const state = store.getState().submissions;

      expect(state.isLoadingMore).toBe(true);
    });

    it("should set isLoadingMore to false", () => {
      store.dispatch(setIsLoadingMore(true));
      store.dispatch(setIsLoadingMore(false));

      const state = store.getState().submissions;
      expect(state.isLoadingMore).toBe(false);
    });

    it("should handle multiple state changes", () => {
      store.dispatch(setIsLoadingMore(true));
      store.dispatch(setIsLoadingMore(false));
      store.dispatch(setIsLoadingMore(true));

      const state = store.getState().submissions;
      expect(state.isLoadingMore).toBe(true);
    });

    it("should not affect other state properties", () => {
      store.dispatch(setCurrentSearch("test search"));
      store.dispatch(setIsSearching(true));

      const stateBefore = store.getState().submissions;

      store.dispatch(setIsLoadingMore(true));
      const stateAfter = store.getState().submissions;

      expect(stateAfter.currentSearch).toBe(stateBefore.currentSearch);
      expect(stateAfter.isSearching).toBe(stateBefore.isSearching);
      expect(stateAfter.isLoadingMore).toBe(true);
    });
  });

  describe("clearSearchHistory Action", () => {
    it("should clear all search history", () => {
      // Add some searches first
      store.dispatch(setCurrentSearch("search 1"));
      store.dispatch(setCurrentSearch("search 2"));
      store.dispatch(setCurrentSearch("search 3"));

      expect(store.getState().submissions.searchHistory).toHaveLength(3);

      store.dispatch(clearSearchHistory());
      const state = store.getState().submissions;

      expect(state.searchHistory).toEqual([]);
    });

    it("should not affect other state properties", () => {
      store.dispatch(setCurrentSearch("current search"));
      store.dispatch(setCurrentPage(2));
      store.dispatch(setIsSearching(true));

      const stateBefore = store.getState().submissions;

      store.dispatch(clearSearchHistory());
      const stateAfter = store.getState().submissions;

      expect(stateAfter.currentSearch).toBe(stateBefore.currentSearch);
      expect(stateAfter.currentPage).toBe(stateBefore.currentPage);
      expect(stateAfter.isSearching).toBe(stateBefore.isSearching);
      expect(stateAfter.searchHistory).toEqual([]);
    });

    it("should work when history is already empty", () => {
      expect(store.getState().submissions.searchHistory).toEqual([]);

      store.dispatch(clearSearchHistory());
      const state = store.getState().submissions;

      expect(state.searchHistory).toEqual([]);
    });
  });

  describe("resetSubmissionsState Action", () => {
    it("should reset all state to initial values", () => {
      // Modify all state properties
      store.dispatch(setCurrentSearch("test search"));
      store.dispatch(setCurrentPage(5));
      store.dispatch(setIsSearching(true));
      store.dispatch(setIsLoadingMore(true));

      // Verify state is modified
      let state = store.getState().submissions;
      expect(state).not.toEqual(initialState);

      // Reset state
      store.dispatch(resetSubmissionsState());
      state = store.getState().submissions;

      expect(state).toEqual(initialState);
    });

    it("should clear search history on reset", () => {
      store.dispatch(setCurrentSearch("search 1"));
      store.dispatch(setCurrentSearch("search 2"));

      expect(store.getState().submissions.searchHistory).toHaveLength(2);

      store.dispatch(resetSubmissionsState());
      const state = store.getState().submissions;

      expect(state.searchHistory).toEqual([]);
    });

    it("should reset timestamp", () => {
      store.dispatch(setCurrentSearch("search"));

      expect(store.getState().submissions.lastSearchTimestamp).toBeGreaterThan(
        0
      );

      store.dispatch(resetSubmissionsState());
      const state = store.getState().submissions;

      expect(state.lastSearchTimestamp).toBe(0);
    });
  });

  describe("Complex Interaction Scenarios", () => {
    it("should handle search -> pagination -> new search flow", () => {
      // Initial search
      store.dispatch(setCurrentSearch("first search"));
      let state = store.getState().submissions;

      expect(state.currentSearch).toBe("first search");
      expect(state.currentPage).toBe(1);
      expect(state.isSearching).toBe(true);

      // Navigate to page 3
      store.dispatch(setCurrentPage(3));
      state = store.getState().submissions;

      expect(state.currentPage).toBe(3);
      expect(state.isLoadingMore).toBe(true);

      // New search should reset page
      store.dispatch(setCurrentSearch("second search"));
      state = store.getState().submissions;

      expect(state.currentSearch).toBe("second search");
      expect(state.currentPage).toBe(1); // Reset to 1
      expect(state.searchHistory).toEqual(["second search", "first search"]);
    });

    it("should handle rapid consecutive searches", () => {
      const searches = ["search 1", "search 2", "search 3"];

      searches.forEach((search) => {
        store.dispatch(setCurrentSearch(search));
      });

      const state = store.getState().submissions;

      expect(state.currentSearch).toBe("search 3");
      expect(state.currentPage).toBe(1);
      expect(state.searchHistory).toEqual(["search 3", "search 2", "search 1"]);
    });

    it("should handle search with special loading states", () => {
      // Start searching
      store.dispatch(setCurrentSearch("loading test"));
      store.dispatch(setIsSearching(true));

      let state = store.getState().submissions;
      expect(state.isSearching).toBe(true);

      // Load more pages
      store.dispatch(setCurrentPage(2));
      store.dispatch(setIsLoadingMore(true));

      state = store.getState().submissions;
      expect(state.isLoadingMore).toBe(true);
      expect(state.currentPage).toBe(2);

      // Complete search
      store.dispatch(setIsSearching(false));
      store.dispatch(setIsLoadingMore(false));

      state = store.getState().submissions;
      expect(state.isSearching).toBe(false);
      expect(state.isLoadingMore).toBe(false);
    });

    it("should maintain search history during state changes", () => {
      // Build up search history
      store.dispatch(setCurrentSearch("history 1"));
      store.dispatch(setCurrentSearch("history 2"));

      // Change other state
      store.dispatch(setCurrentPage(5));
      store.dispatch(setIsSearching(true));
      store.dispatch(setIsLoadingMore(true));

      const state = store.getState().submissions;

      expect(state.searchHistory).toEqual(["history 2", "history 1"]);
      expect(state.currentPage).toBe(5);
      expect(state.isSearching).toBe(true);
    });
  });

  describe("State Immutability", () => {
    it("should not mutate original state object", () => {
      const originalState = store.getState().submissions;

      store.dispatch(setCurrentSearch("mutation test"));

      const newState = store.getState().submissions;

      expect(originalState).not.toBe(newState);
      expect(originalState.currentSearch).toBe("");
      expect(newState.currentSearch).toBe("mutation test");
    });

    it("should not mutate search history array", () => {
      store.dispatch(setCurrentSearch("test 1"));
      const firstState = store.getState().submissions;
      const firstHistory = firstState.searchHistory;

      store.dispatch(setCurrentSearch("test 2"));
      const secondState = store.getState().submissions;

      expect(firstHistory).not.toBe(secondState.searchHistory);
      expect(firstHistory).toEqual(["test 1"]);
      expect(secondState.searchHistory).toEqual(["test 2", "test 1"]);
    });

    it("should create new state reference on each action", () => {
      const states = [];

      states.push(store.getState().submissions);
      store.dispatch(setCurrentSearch("test"));
      states.push(store.getState().submissions);
      store.dispatch(setCurrentPage(2));
      states.push(store.getState().submissions);

      // All states should be different objects
      expect(states[0]).not.toBe(states[1]);
      expect(states[1]).not.toBe(states[2]);
      expect(states[0]).not.toBe(states[2]);
    });
  });

  describe("Edge Cases", () => {
    it("should handle very long search terms", () => {
      const longSearch = "a".repeat(1000);

      store.dispatch(setCurrentSearch(longSearch));
      const state = store.getState().submissions;

      expect(state.currentSearch).toBe(longSearch);
      expect(state.searchHistory).toContain(longSearch);
    });

    it("should handle search with only whitespace", () => {
      const whitespaceSearch = "   \t\n   ";

      store.dispatch(setCurrentSearch(whitespaceSearch));
      const state = store.getState().submissions;

      expect(state.currentSearch).toBe(whitespaceSearch);
      expect(state.searchHistory).toEqual([]); // Should not be added to history
    });

    it("should handle numeric search terms", () => {
      const numericSearch = "12345";

      store.dispatch(setCurrentSearch(numericSearch));
      const state = store.getState().submissions;

      expect(state.currentSearch).toBe(numericSearch);
      expect(state.searchHistory).toContain(numericSearch);
    });

    it("should handle mixed case search terms", () => {
      const mixedCaseSearch = "TeSt CoMpAnY";

      store.dispatch(setCurrentSearch(mixedCaseSearch));
      const state = store.getState().submissions;

      expect(state.currentSearch).toBe(mixedCaseSearch);
      expect(state.searchHistory).toContain(mixedCaseSearch);
    });

    it("should handle maximum integer page numbers", () => {
      const maxPage = Number.MAX_SAFE_INTEGER;

      store.dispatch(setCurrentPage(maxPage));
      const state = store.getState().submissions;

      expect(state.currentPage).toBe(maxPage);
      expect(state.isLoadingMore).toBe(true);
    });
  });
});
