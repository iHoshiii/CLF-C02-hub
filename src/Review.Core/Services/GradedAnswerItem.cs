using Review.Core.Enums;

namespace Review.Core.Services;

// Per-question grading result including correct answer and explanation.
public sealed record GradedAnswerItem(
    int QuestionId,
    AwsDomain AwsDomain,
    string QuestionText,
    ExamOption? SelectedOption,
    ExamOption CorrectOption,
    bool IsCorrect,
    string Explanation);
