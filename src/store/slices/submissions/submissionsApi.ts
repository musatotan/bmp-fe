import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Submission, SubmissionsResponse } from "../../types";

// Define a service using a base URL and expected endpoints
export const submissionsApi = createApi({
  reducerPath: "submissionsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api/",
  }),
  tagTypes: ["Submission"],
  endpoints: (builder) => ({
    // GET submissions with pagination and search
    getSubmissions: builder.query<
      SubmissionsResponse,
      { page?: number; limit?: number; search?: string }
    >({
      query: ({ page = 1, limit = 5, search = "" }) => {
        const params = new URLSearchParams();
        params.set("page", page.toString());
        params.set("limit", limit.toString());
        if (search) params.set("search", search);

        return `submissions?${params}`;
      },

      // 🎯 SMART CACHING STRATEGY
      serializeQueryArgs: ({ queryArgs }) => {
        const { search } = queryArgs;
        // Cache by search term only - ignore page for caching
        return `search:${search || "all"}`;
      },

      // Merge new pages with existing data for pagination
      merge: (currentCache, newItems, { arg }) => {
        if (arg.page === 1) {
          // Reset cache on new search or first page
          return newItems;
        } else {
          // Append new page data for load more functionality
          return {
            ...newItems,
            data: [...(currentCache?.data || []), ...newItems.data],
          };
        }
      },

      // Force refetch when search term changes
      forceRefetch({ currentArg, previousArg }) {
        return currentArg?.search !== previousArg?.search;
      },

      // Cache for 5 minutes
      keepUnusedDataFor: 300,

      // Provide tags for cache invalidation
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({
                type: "Submission" as const,
                id,
              })),
              { type: "Submission", id: "LIST" },
            ]
          : [{ type: "Submission", id: "LIST" }],
    }),

    // POST new submission
    createSubmission: builder.mutation<
      { id: string; submitted_at: string },
      Omit<Submission, "id" | "submitted_at">
    >({
      query: (newSubmission) => ({
        url: "submissions",
        method: "POST",
        body: newSubmission,
      }),

      // Invalidate submissions list to trigger refetch
      invalidatesTags: [{ type: "Submission", id: "LIST" }],

      // Optimistically update the cache
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;

          // Add the new submission to existing cache entries
          dispatch(
            submissionsApi.util.updateQueryData(
              "getSubmissions",
              { page: 1, search: "" },
              (draft) => {
                draft.data.unshift({
                  ...arg,
                  id: data.id,
                  submitted_at: data.submitted_at,
                });
                draft.pagination.total += 1;
              }
            )
          );
        } catch {
          // If mutation fails, RTK Query will revert the optimistic update
        }
      },
    }),
  }),
});

// Export hooks for usage in functional components
export const {
  useGetSubmissionsQuery,
  useCreateSubmissionMutation,
  useLazyGetSubmissionsQuery,
} = submissionsApi;
