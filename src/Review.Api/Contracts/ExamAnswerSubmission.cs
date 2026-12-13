using Review.Core.Enums;

namespace Review.Api.Contracts;

// Single user answer entry submitted to POST /api/exams/grade.
public sealed record ExamAnswerSubmission(int QuestionId, ExamOption? SelectedOption);
