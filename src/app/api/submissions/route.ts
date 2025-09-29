import { NextRequest } from "next/server";
import { RegisterFormData } from "@/components/features/register-form";
import {
  SubmissionStorage,
  SubmissionSearch,
  Pagination,
  SubmissionValidator,
  ApiResponse,
  type Submission,
} from "@/lib/submission-utils";

/**
 * POST /api/submissions - Clean, SOLID implementation
 */
export async function POST(request: NextRequest) {
  try {
    const formData: RegisterFormData = await request.json();

    // Validation - Single Responsibility
    const validationError = SubmissionValidator.validateRequired(formData);
    if (validationError) {
      return ApiResponse.error(validationError, 400);
    }

    // Create submission with metadata
    const submission: Submission = {
      ...formData,
      id: crypto.randomUUID(),
      submitted_at: new Date().toISOString(),
    };

    // File operations - Single Responsibility
    const submissions = await SubmissionStorage.readSubmissions();
    submissions.push(submission);
    await SubmissionStorage.writeSubmissions(submissions);

    // Success response - DRY compliance
    return ApiResponse.success(
      {
        message: "Submission saved successfully",
        id: submission.id,
        submitted_at: submission.submitted_at,
      },
      201
    );
  } catch (error) {
    console.error("POST /api/submissions error:", error);
    return ApiResponse.error("Internal server error");
  }
}

/**
 * GET /api/submissions - Clean, SOLID implementation
 */
export async function GET(request: NextRequest) {
  try {
    // Get query parameters
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "5");

    // File operations - Single Responsibility
    let submissions = await SubmissionStorage.readSubmissions();

    // Search operations - Single Responsibility
    submissions = SubmissionSearch.filter(submissions, search);
    submissions = SubmissionSearch.sort(submissions);

    // Pagination - Single Responsibility
    const result = Pagination.paginate(submissions, page, limit);

    // Success response - DRY compliance
    return ApiResponse.success(result);
  } catch (error) {
    console.error("GET /api/submissions error:", error);
    return ApiResponse.error("Internal server error");
  }
}
