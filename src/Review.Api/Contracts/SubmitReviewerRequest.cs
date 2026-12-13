using Review.Core.Enums;

namespace Review.Api.Contracts;

// Public submission payload for POST /api/reviewers/submit.
public sealed record SubmitReviewerRequest(
    string Title,
    string ContentMarkdown,
    AwsDomain AwsDomain,
    string SubmittedBy,
    string? SourceUrl);
