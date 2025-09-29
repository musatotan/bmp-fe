"use client";

import { LoadMoreButton, EmptyState } from "@/components/ui";
import { SearchBox, SubmissionCard } from "@/components/features";
import { useSubmissions } from "@/hooks/useSubmissionsRedux";

/**
 * SubmissionsPage - SOLID & DRY Compliant
 *
 * SRP: Single responsibility - Page layout and component orchestration
 * OCP: Open for extension via component props
 * DIP: Depends on abstractions (hooks, services) not concretions
 */
export default function SubmissionsPage() {
  // Custom hook handles all state management (SRP)
  const {
    submissions,
    pagination,
    searchTerm,
    setSearchTerm,
    loading,
    error,
    handleLoadMore,
    refetch,
  } = useSubmissions(5);

  // Loading state
  if (loading.initial) {
    return (
      <div className="bg-brand-blue pt-40 pb-20 mx-auto min-h-[100vh] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-white mx-auto mb-4"></div>
          <p className="text-brand-white">Loading submissions...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="bg-brand-blue pt-40 pb-20 mx-auto min-h-[100vh] flex items-center justify-center">
        <div className="text-center" data-testid="error-state">
          <h2 className="text-2xl font-bold text-brand-white mb-4">
            Failed to load submissions
          </h2>
          <p className="text-brand-white/80 mb-6">
            There was an error loading the submissions. Please try again.
          </p>
          <button
            onClick={refetch}
            className="bg-brand-white text-brand-blue px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors"
            data-testid="retry-button"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="bg-brand-blue pt-40 pb-20 mx-auto min-h-[100vh]"
      data-testid="submissions-page"
    >
      <div className="w-full mx-auto max-w-fit md:max-w-2xl lg:max-w-4xl space-y-10 transition-all duration-300 ease-in-out">
        <div className="flex-flex-col space-y-8 w-full">
          {/* Page Header */}
          <div className="flex flex-col space-y-8 w-full">
            <h1 className="text-4xl font-bold text-brand-white">
              Interested Dealerships
            </h1>

            {/* Search Box Component - SRP */}
            <SearchBox
              value={searchTerm}
              onChange={setSearchTerm}
              isSearching={loading.search}
            />
          </div>

          {/* Submissions List */}
          <div
            className="flex flex-col space-y-2 w-full"
            data-testid="submissions-list"
          >
            {submissions.length === 0 && !loading.initial ? (
              /* Empty State Component - SRP */
              <EmptyState
                isSearchResult={!!searchTerm}
                searchTerm={searchTerm}
              />
            ) : (
              <>
                {/* Submission Cards - SRP */}
                {submissions.map((submission) => (
                  <SubmissionCard key={submission.id} submission={submission} />
                ))}

                {/* Load More Button - SRP */}
                {pagination.hasMore && (
                  <LoadMoreButton
                    onClick={handleLoadMore}
                    loading={loading.more}
                  />
                )}

                {/* Pagination Info */}
                {submissions.length > 0 && (
                  <div className="text-center text-brand-white/70 text-sm">
                    Showing {submissions.length} of {pagination.total}{" "}
                    submissions
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
