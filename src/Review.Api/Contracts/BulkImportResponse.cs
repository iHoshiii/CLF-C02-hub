namespace Review.Api.Contracts;

// Response summary returned by POST /api/admin/import.
public sealed record BulkImportResponse(ReviewerNoteDto Reviewer, int ImportedQuestionCount);
