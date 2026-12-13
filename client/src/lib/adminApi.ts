import type { ApprovalStatus, AwsDomain, TrackStatus } from '../types/aws';
import type {
  AdminExamQuestion,
  AdminUpsertQuestionPayload,
  AdminUpsertReviewerPayload,
  BulkImportResponse,
  ReviewerNote,
} from '../types/api';
import { apiRequest } from './apiClient';

// JWT-authenticated API helpers for all /api/admin/* content management routes.
export function fetchAdminReviewers(
  token: string,
  approvalStatus?: ApprovalStatus
): Promise<ReviewerNote[]> {
  const suffix = approvalStatus ? `?approvalStatus=${approvalStatus}` : '';
  return apiRequest<ReviewerNote[]>(`/api/admin/reviewers${suffix}`, {}, token);
}

export function createAdminReviewer(
  token: string,
  payload: AdminUpsertReviewerPayload
): Promise<ReviewerNote> {
  return apiRequest<ReviewerNote>(
    '/api/admin/reviewers',
    { method: 'POST', body: JSON.stringify(payload) },
    token
  );
}

export function updateAdminReviewer(
  token: string,
  id: number,
  payload: AdminUpsertReviewerPayload
): Promise<ReviewerNote> {
  return apiRequest<ReviewerNote>(
    `/api/admin/reviewers/${id}`,
    { method: 'PUT', body: JSON.stringify(payload) },
    token
  );
}

export function deleteAdminReviewer(token: string, id: number): Promise<void> {
  return apiRequest<void>(`/api/admin/reviewers/${id}`, { method: 'DELETE' }, token);
}

export function updateReviewerTrackStatus(
  token: string,
  id: number,
  trackStatus: TrackStatus
): Promise<ReviewerNote> {
  return apiRequest<ReviewerNote>(
    `/api/admin/reviewers/${id}/status`,
    { method: 'PATCH', body: JSON.stringify({ trackStatus }) },
    token
  );
}

export function reorderOfficialTrack(
  token: string,
  items: { id: number; trackOrder: number }[]
): Promise<ReviewerNote[]> {
  return apiRequest<ReviewerNote[]>(
    '/api/admin/reviewers/reorder',
    { method: 'PATCH', body: JSON.stringify(items) },
    token
  );
}

export function approvePendingReviewer(
  token: string,
  id: number,
  edits?: Partial<AdminUpsertReviewerPayload>
): Promise<ReviewerNote> {
  return apiRequest<ReviewerNote>(
    `/api/admin/reviewers/${id}/approve`,
    { method: 'PATCH', body: JSON.stringify(edits ?? {}) },
    token
  );
}

export function rejectPendingReviewer(token: string, id: number): Promise<ReviewerNote> {
  return apiRequest<ReviewerNote>(`/api/admin/reviewers/${id}/reject`, { method: 'PATCH' }, token);
}

export function fetchAdminQuestions(
  token: string,
  domain?: AwsDomain
): Promise<AdminExamQuestion[]> {
  const suffix = domain ? `?domain=${domain}` : '';
  return apiRequest<AdminExamQuestion[]>(`/api/admin/questions${suffix}`, {}, token);
}

export function createAdminQuestion(
  token: string,
  payload: AdminUpsertQuestionPayload
): Promise<AdminExamQuestion> {
  return apiRequest<AdminExamQuestion>(
    '/api/admin/questions',
    { method: 'POST', body: JSON.stringify(payload) },
    token
  );
}

export function updateAdminQuestion(
  token: string,
  id: number,
  payload: AdminUpsertQuestionPayload
): Promise<AdminExamQuestion> {
  return apiRequest<AdminExamQuestion>(
    `/api/admin/questions/${id}`,
    { method: 'PUT', body: JSON.stringify(payload) },
    token
  );
}

export function deleteAdminQuestion(token: string, id: number): Promise<void> {
  return apiRequest<void>(`/api/admin/questions/${id}`, { method: 'DELETE' }, token);
}

export function bulkImportTopic(token: string, rawJson: string): Promise<BulkImportResponse> {
  return apiRequest<BulkImportResponse>(
    '/api/admin/import',
    { method: 'POST', body: rawJson },
    token
  );
}
