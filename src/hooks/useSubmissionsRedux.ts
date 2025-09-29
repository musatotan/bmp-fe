import { useCallback, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  useGetSubmissionsQuery,
  useCreateSubmissionMutation,
} from "@/store/slices/submissions/submissionsApi";
import {
  setCurrentSearch,
  setCurrentPage,
  setIsSearching,
  setIsLoadingMore,
} from "@/store/slices/submissions/submissionsSlice";
import { useDebounce } from "./useDebounce";
import type { Submission, PaginationInfo } from "@/store/types";

interface UseSubmissionsReturn {
  submissions: Submission[];
  pagination: PaginationInfo;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  loading: {
    initial: boolean;
    more: boolean;
    search: boolean;
  };
  error: unknown;
  handleLoadMore: () => void;
  refetch: () => void;
  createSubmission: ReturnType<typeof useCreateSubmissionMutation>[0];
}

export const useSubmissions = (
  initialLimit: number = 5
): UseSubmissionsReturn => {
  const dispatch = useAppDispatch();

  // Redux state
  const { currentSearch, currentPage, isSearching, isLoadingMore } =
    useAppSelector((state) => state.submissions);

  // Debounce the search term
  const { debouncedValue: debouncedSearchTerm, isPending: isSearchPending } =
    useDebounce(currentSearch, 1000);

  // RTK Query for current page
  const {
    data,
    isLoading: isInitialLoading,
    isFetching,
    error,
    refetch: queryRefetch,
  } = useGetSubmissionsQuery({
    search: debouncedSearchTerm,
    page: currentPage,
    limit: initialLimit,
  });

  const [createSubmission] = useCreateSubmissionMutation();

  // Update search loading state
  useEffect(() => {
    dispatch(setIsSearching(isSearchPending));
  }, [isSearchPending, dispatch]);

  // Update loading more state
  useEffect(() => {
    dispatch(setIsLoadingMore(currentPage > 1 && isFetching));
  }, [isFetching, currentPage, dispatch]);

  // Handlers
  const setSearchTerm = useCallback(
    (term: string) => {
      dispatch(setCurrentSearch(term));
    },
    [dispatch]
  );

  const handleLoadMore = useCallback(() => {
    if (!isLoadingMore && data?.pagination.hasMore) {
      dispatch(setCurrentPage(currentPage + 1));
    }
  }, [isLoadingMore, data?.pagination, currentPage, dispatch]);

  const refetch = useCallback(() => {
    dispatch(setCurrentPage(1));
    queryRefetch();
  }, [dispatch, queryRefetch]);

  // Loading states
  const loading = {
    initial: isInitialLoading && currentPage === 1,
    more: isLoadingMore,
    search: isSearching,
  };

  return {
    submissions: data?.data || [],
    pagination: data?.pagination || {
      page: 1,
      limit: initialLimit,
      total: 0,
      totalPages: 0,
      hasMore: false,
    },
    searchTerm: currentSearch,
    setSearchTerm,
    loading,
    error,
    handleLoadMore,
    refetch,
    createSubmission,
  };
};
