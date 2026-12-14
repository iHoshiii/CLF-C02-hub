using Review.Core.Entities;
using Review.Core.Enums;

namespace Review.Api.Contracts;

// Full admin DTO for managing practice exam questions, answers, and publish flags.
public sealed record AdminExamQuestionDto(
    int Id,
    int? ReviewerNoteId,
    AwsDomain AwsDomain,
    string QuestionText,
    string OptionA,
    string OptionB,
    string OptionC,
    string OptionD,
    ExamOption CorrectOption,
    string Explanation,
    bool IsPublished,
    DateTimeOffset CreatedAt)
{
    public static AdminExamQuestionDto FromEntity(ExamQuestion question) =>
        new(
            question.Id,
            question.ReviewerNoteId,
            question.AwsDomain,
            question.QuestionText,
            question.OptionA,
            question.OptionB,
            question.OptionC,
            question.OptionD,
            question.CorrectOption,
            question.Explanation,
            question.IsPublished,
            question.CreatedAt);
}
