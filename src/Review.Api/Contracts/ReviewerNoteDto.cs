using Review.Core.Entities;
using Review.Core.Enums;

namespace Review.Api.Contracts;

// Public and admin DTO representing a reviewer study note.
public sealed record ReviewerNoteDto(
    int Id,
    string Title,
    string ContentMarkdown,
    AwsDomain AwsDomain,
    bool IsOfficialTrack,
    TrackStatus TrackStatus,
    int TrackOrder,
    ApprovalStatus ApprovalStatus,
    string SubmittedBy,
    string? SourceUrl,
    DateTimeOffset CreatedAt,
    DateTimeOffset UpdatedAt)
{
    public static ReviewerNoteDto FromEntity(ReviewerNote note) =>
        new(
            note.Id,
            note.Title,
            note.ContentMarkdown,
            note.AwsDomain,
            note.IsOfficialTrack,
            note.TrackStatus,
            note.TrackOrder,
            note.ApprovalStatus,
            note.SubmittedBy,
            note.SourceUrl,
            note.CreatedAt,
            note.UpdatedAt);
}
