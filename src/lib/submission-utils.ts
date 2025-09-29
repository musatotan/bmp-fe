// Utility functions for file operations - SRP compliance
import { promises as fs } from "fs";
import { join } from "path";

const SUBMISSIONS_FILE = join(process.cwd(), "src", "data", "submissions.json");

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

// File operations utility - Single Responsibility
export class SubmissionStorage {
  static async readSubmissions(): Promise<Submission[]> {
    try {
      const fileContent = await fs.readFile(SUBMISSIONS_FILE, "utf-8");
      return JSON.parse(fileContent);
    } catch {
      return [];
    }
  }

  static async writeSubmissions(submissions: Submission[]): Promise<void> {
    await fs.writeFile(
      SUBMISSIONS_FILE,
      JSON.stringify(submissions, null, 2),
      "utf-8"
    );
  }
}

// Search utility - Single Responsibility
export class SubmissionSearch {
  static filter(submissions: Submission[], searchTerm: string): Submission[] {
    if (!searchTerm) return submissions;

    const searchLower = searchTerm.toLowerCase();
    return submissions.filter(
      (submission) =>
        submission.company.toLowerCase().includes(searchLower) ||
        submission.name.toLowerCase().includes(searchLower) ||
        submission.email_address.toLowerCase().includes(searchLower)
    );
  }

  static sort(submissions: Submission[]): Submission[] {
    return submissions.sort(
      (a, b) =>
        new Date(b.submitted_at).getTime() - new Date(a.submitted_at).getTime()
    );
  }
}

// Pagination utility - Single Responsibility
export class Pagination {
  static paginate<T>(
    items: T[],
    page: number,
    limit: number
  ): {
    data: T[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
      hasMore: boolean;
    };
  } {
    const currentPage = Math.max(1, page);
    const itemsPerPage = Math.min(Math.max(1, limit), 50);

    const total = items.length;
    const totalPages = Math.ceil(total / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const hasMore = currentPage < totalPages;

    return {
      data: items.slice(startIndex, endIndex),
      pagination: {
        page: currentPage,
        limit: itemsPerPage,
        total,
        totalPages,
        hasMore,
      },
    };
  }
}

// Validation utility - Single Responsibility
export class SubmissionValidator {
  static validateRequired(data: Record<string, unknown>): string | null {
    if (!data.name || !data.company || !data.email_address) {
      return "Missing required fields";
    }
    return null;
  }
}

// Response utility - DRY compliance
export class ApiResponse {
  static success<T>(data: T, status: number = 200) {
    return Response.json(data, { status });
  }

  static error(message: string, status: number = 500) {
    return Response.json({ error: message }, { status });
  }
}
