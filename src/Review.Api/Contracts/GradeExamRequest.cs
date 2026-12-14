namespace Review.Api.Contracts;

// Request payload for POST /api/exams/grade.
public sealed record GradeExamRequest(IReadOnlyList<ExamAnswerSubmission> Answers);
