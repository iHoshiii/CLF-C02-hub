import type { AwsDomain, ExamOption } from '../types/aws';
import type {
  GenerateExamResponse,
  GradedExamSummary,
  ReviewerNote,
  SubmitReviewerPayload,
} from '../types/api';
import { apiRequest } from './apiClient';

// Public API helpers for Study Track, Reviewer Library, Submissions, and Practice Exams.
export function fetchApprovedReviewers(params?: {
  domain?: AwsDomain;
  search?: string;
  officialOnly?: boolean;
}): Promise<ReviewerNote[]> {
  const query = new URLSearchParams();
  if (params?.domain) query.set('domain', params.domain);
  if (params?.search?.trim()) query.set('search', params.search.trim());
  if (params?.officialOnly) query.set('officialOnly', 'true');
  const suffix = query.toString() ? `?${query.toString()}` : '';
  return apiRequest<ReviewerNote[]>(`/api/reviewers${suffix}`);
}

export function submitCommunityReviewer(payload: SubmitReviewerPayload): Promise<ReviewerNote> {
  return apiRequest<ReviewerNote>('/api/reviewers/submit', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function generatePracticeExam(
  domains: AwsDomain[],
  count: number
): Promise<GenerateExamResponse> {
  return apiRequest<GenerateExamResponse>('/api/exams/generate', {
    method: 'POST',
    body: JSON.stringify({ domains, count }),
  });
}

export function gradePracticeExam(
  answers: { questionId: number; selectedOption: ExamOption | null }[]
): Promise<GradedExamSummary> {
  return apiRequest<GradedExamSummary>('/api/exams/grade', {
    method: 'POST',
    body: JSON.stringify({ answers }),
  });
}
