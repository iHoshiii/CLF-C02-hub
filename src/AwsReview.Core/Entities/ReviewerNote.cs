using AwsReview.Core.Enums;

namespace AwsReview.Core.Entities;

// Markdown study note representing either an official track item or a community submission.
public class ReviewerNote
{
    public int Id { get; set; }

    public string Title { get; set; } = string.Empty;

    public string ContentMarkdown { get; set; } = string.Empty;

    public AwsDomain AwsDomain { get; set; }

    public bool IsOfficialTrack { get; set; }

    public TrackStatus TrackStatus { get; set; } = TrackStatus.Planned;

    public int TrackOrder { get; set; }

    public ApprovalStatus ApprovalStatus { get; set; } = ApprovalStatus.Pending;

    public string SubmittedBy { get; set; } = string.Empty;

    public string? SourceUrl { get; set; }

    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;

    public DateTimeOffset UpdatedAt { get; set; } = DateTimeOffset.UtcNow;

    public ICollection<ExamQuestion> ExamQuestions { get; set; } = [];
}
