using Review.Core.Enums;

namespace Review.Api.Contracts;

// Admin create/update payload for an exam question.
public sealed record AdminUpsertQuestionRequest(
    int? ReviewerNoteId,
    AwsDomain AwsDomain,
    string QuestionText,
    string OptionA,
    string OptionB,
    string OptionC,
    string OptionD,
    ExamOption CorrectOption,
    string Explanation,
    bool IsPublished);
