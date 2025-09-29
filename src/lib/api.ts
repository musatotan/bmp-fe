// Simple, pragmatic API layer - SOLID but not over-engineered

// Types
export interface Submission {
  id: string;
  name: string;
  company: string;
  mobile_phone: string;
  email_address: string;
  postcode: string;
  pay_later: boolean;
  pay_now: boolean;
  submitted_at: string;
}

export interface SubmissionsResponse {
  data: Submission[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasMore: boolean;
  };
}

// API functions - Simple and focused
export const submissionApi = {
  // Create a new submission
  async create(
    data: Omit<Submission, "id" | "submitted_at">
  ): Promise<{ id: string; submitted_at: string }> {
    const response = await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response
        .json()
        .catch(() => ({ error: "Network error" }));
      throw new Error(error.error || `HTTP ${response.status}`);
    }

    return response.json();
  },

  // Get submissions with pagination and search
  async getAll(
    params: { page?: number; limit?: number; search?: string } = {}
  ): Promise<SubmissionsResponse> {
    const searchParams = new URLSearchParams();

    if (params.page) searchParams.set("page", params.page.toString());
    if (params.limit) searchParams.set("limit", params.limit.toString());
    if (params.search) searchParams.set("search", params.search);

    const response = await fetch(`/api/submissions?${searchParams}`);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return response.json();
  },
};
