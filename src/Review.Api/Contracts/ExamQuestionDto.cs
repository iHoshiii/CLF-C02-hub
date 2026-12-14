using Review.Core.Entities;
using Review.Core.Enums;

namespace Review.Api.Contracts;

// Public exam question DTO omitting CorrectOption and Explanation until graded.
public sealed record ExamQuestionDto(
    int Id,
    AwsDomain AwsDomain,
    string QuestionText,
    string OptionA,
    string OptionB,
    string OptionC,
    string OptionD)
{
    public static ExamQuestionDto FromEntity(ExamQuestion question) =>
        new(
            question.Id,
            question.AwsDomain,
            question.QuestionText,
            question.OptionA,
            question.OptionB,
            question.OptionC,
            question.OptionD);
}
