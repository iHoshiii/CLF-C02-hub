using Review.Core.Enums;

namespace Review.Api.Contracts;

// Optional admin edits applied while approving a pending community submission.
public sealed record ApproveReviewerRequest(
    string? Title,
    string? ContentMarkdown,
    AwsDomain? AwsDomain,
    bool? IsOfficialTrack,
    TrackStatus? TrackStatus,
    int? TrackOrder,
    string? SourceUrl);
