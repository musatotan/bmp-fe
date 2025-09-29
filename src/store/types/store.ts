// Note: RootState and AppDispatch will be defined in store/index.ts
// to avoid circular imports

// API Response types (migrated from lib/api.ts)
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

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasMore: boolean;
}

export interface SubmissionsResponse {
  data: Submission[];
  pagination: PaginationInfo;
}

// Cache types
export interface CacheEntry<T = unknown> {
  data: T;
  timestamp: number;
  ttl: number;
  key: string;
}

// Toast types
export interface ToastItem {
  id: string;
  variant: "success" | "error" | "info" | "warning";
  title: string;
  description: string;
  duration?: number;
  timestamp: number;
}
