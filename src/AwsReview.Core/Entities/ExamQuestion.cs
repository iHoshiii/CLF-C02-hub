using AwsReview.Core.Enums;

namespace AwsReview.Core.Entities;

// Multiple-choice practice exam question optionally linked to a reviewer note.
public class ExamQuestion
{
    public int Id { get; set; }

    public int? ReviewerNoteId { get; set; }

    public ReviewerNote? ReviewerNote { get; set; }

    public AwsDomain AwsDomain { get; set; }

    public string QuestionText { get; set; } = string.Empty;

    public string OptionA { get; set; } = string.Empty;

    public string OptionB { get; set; } = string.Empty;

    public string OptionC { get; set; } = string.Empty;

    public string OptionD { get; set; } = string.Empty;

    public ExamOption CorrectOption { get; set; }

    public string Explanation { get; set; } = string.Empty;

    public bool IsPublished { get; set; }

    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
}
