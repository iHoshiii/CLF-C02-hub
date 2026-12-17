import type { ApprovalStatus, AwsDomain, ExamOption, TrackStatus } from './aws';

// Shared API DTO types aligned with Review.Api JSON contracts.
export interface ReviewerNote {
  id: number;
  title: string;
  contentMarkdown: string;
  awsDomain: AwsDomain;
  isOfficialTrack: boolean;
  trackStatus: TrackStatus;
  trackOrder: number;
  approvalStatus: ApprovalStatus;
  submittedBy: string;
  sourceUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface SubmitReviewerPayload {
  title: string;
  contentMarkdown: string;
  awsDomain: AwsDomain;
  submittedBy: string;
  sourceUrl: string | null;
}

export interface AdminUpsertReviewerPayload {
  title: string;
  contentMarkdown: string;
  awsDomain: AwsDomain;
  isOfficialTrack: boolean;
  trackStatus: TrackStatus;
  trackOrder: number;
  submittedBy: string;
  sourceUrl: string | null;
}

export interface PublicExamQuestion {
  id: number;
  awsDomain: AwsDomain;
  questionText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
}

export interface GenerateExamResponse {
  totalAvailable: number;
  questions: PublicExamQuestion[];
}

export interface DomainScore {
  awsDomain: AwsDomain;
  total: number;
  correct: number;
  percent: number;
}

export interface GradedAnswer {
  questionId: number;
  awsDomain: AwsDomain;
  questionText: string;
  selectedOption: ExamOption | null;
  correctOption: ExamOption;
  isCorrect: boolean;
  explanation: string;
}

export interface GradedExamSummary {
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
  domainBreakdown: DomainScore[];
  results: GradedAnswer[];
}

export interface AdminExamQuestion extends PublicExamQuestion {
  reviewerNoteId: number | null;
  correctOption: ExamOption;
  explanation: string;
  isPublished: boolean;
  createdAt: string;
}

export interface AdminUpsertQuestionPayload {
  reviewerNoteId: number | null;
  awsDomain: AwsDomain;
  questionText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctOption: ExamOption;
  explanation: string;
  isPublished: boolean;
}

export interface BulkImportResponse {
  reviewer: ReviewerNote;
  importedQuestionCount: number;
}
