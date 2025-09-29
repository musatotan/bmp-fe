import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface SubmissionsState {
  // Current search state
  currentSearch: string;
  currentPage: number;
  isSearching: boolean;
  lastSearchTimestamp: number;

  // Cache management
  searchHistory: string[];

  // UI state
  isLoadingMore: boolean;
}

const initialState: SubmissionsState = {
  currentSearch: "",
  currentPage: 1,
  isSearching: false,
  lastSearchTimestamp: 0,
  searchHistory: [],
  isLoadingMore: false,
};

const submissionsSlice = createSlice({
  name: "submissions",
  initialState,
  reducers: {
    setCurrentSearch: (state, action: PayloadAction<string>) => {
      const newSearch = action.payload;

      // Only update if search term actually changed
      if (state.currentSearch !== newSearch) {
        state.currentSearch = newSearch;
        state.currentPage = 1; // Reset pagination on new search
        state.isSearching = true;
        state.lastSearchTimestamp = Date.now();

        // Add to search history (avoid duplicates)
        if (newSearch.trim() && !state.searchHistory.includes(newSearch)) {
          state.searchHistory.unshift(newSearch);
          // Keep only last 10 searches
          state.searchHistory = state.searchHistory.slice(0, 10);
        }
      }
    },

    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
      state.isLoadingMore = action.payload > 1;
    },

    setIsSearching: (state, action: PayloadAction<boolean>) => {
      state.isSearching = action.payload;
    },

    setIsLoadingMore: (state, action: PayloadAction<boolean>) => {
      state.isLoadingMore = action.payload;
    },

    clearSearchHistory: (state) => {
      state.searchHistory = [];
    },

    resetSubmissionsState: () => initialState,
  },
});

export const {
  setCurrentSearch,
  setCurrentPage,
  setIsSearching,
  setIsLoadingMore,
  clearSearchHistory,
  resetSubmissionsState,
} = submissionsSlice.actions;

export default submissionsSlice.reducer;
