namespace Review.Api.Contracts;

// AI-friendly bulk import payload creating one reviewer note and its linked exam questions.
public sealed record BulkImportRequest(
    AdminUpsertReviewerRequest Reviewer,
    IReadOnlyList<BulkImportQuestionItem> Questions);
