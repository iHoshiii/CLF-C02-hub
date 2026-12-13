using Review.Core.Enums;

namespace Review.Api.Contracts;

// Admin create/update payload for official or community reviewer notes.
public sealed record AdminUpsertReviewerRequest(
    string Title,
    string ContentMarkdown,
    AwsDomain AwsDomain,
    bool IsOfficialTrack,
    TrackStatus TrackStatus,
    int TrackOrder,
    string SubmittedBy,
    string? SourceUrl);
