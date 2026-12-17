using Review.Core.Enums;

namespace Review.Api.Contracts;

// Question item accepted inside POST /api/admin/import.
public sealed record BulkImportQuestionItem(
    AwsDomain? AwsDomain,
    string QuestionText,
    string OptionA,
    string OptionB,
    string OptionC,
    string OptionD,
    ExamOption CorrectOption,
    string Explanation,
    bool IsPublished = true);
