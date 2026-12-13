namespace Review.Core.Services;

// Aggregate grading summary produced for a completed practice exam attempt.
public sealed record GradedExamSummary(
    int TotalQuestions,
    int CorrectCount,
    int ScorePercent,
    IReadOnlyList<DomainScoreItem> DomainBreakdown,
    IReadOnlyList<GradedAnswerItem> Results);
