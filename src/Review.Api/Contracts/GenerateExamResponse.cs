namespace Review.Api.Contracts;

// Response payload containing randomized published practice exam questions.
public sealed record GenerateExamResponse(int TotalAvailable, IReadOnlyList<ExamQuestionDto> Questions);
