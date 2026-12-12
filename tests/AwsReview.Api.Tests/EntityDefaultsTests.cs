using AwsReview.Core.Entities;
using AwsReview.Core.Enums;
using Xunit;

namespace AwsReview.Api.Tests;

// Verifies safe default states for core domain entities.
public class EntityDefaultsTests
{
    [Fact]
    public void ReviewerNote_DefaultsToPendingAndNonOfficial()
    {
        var note = new ReviewerNote();

        Assert.Equal(ApprovalStatus.Pending, note.ApprovalStatus);
        Assert.False(note.IsOfficialTrack);
        Assert.Equal(TrackStatus.Planned, note.TrackStatus);
        Assert.Null(note.SourceUrl);
    }

    [Fact]
    public void ExamQuestion_DefaultsToUnpublishedWithOptionalReviewerLink()
    {
        var question = new ExamQuestion();

        Assert.False(question.IsPublished);
        Assert.Null(question.ReviewerNoteId);
    }
}
