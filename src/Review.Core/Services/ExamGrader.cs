using Review.Core.Entities;
using Review.Core.Enums;

namespace Review.Core.Services;

// Grades submitted multiple-choice answers against published ExamQuestion entities.
public static class ExamGrader
{
    public static GradedExamSummary Grade(
        IReadOnlyList<ExamQuestion> questions,
        IReadOnlyDictionary<int, ExamOption?> submittedAnswers)
    {
        var results = new List<GradedAnswerItem>(questions.Count);
        var correctCount = 0;

        foreach (var question in questions)
        {
            submittedAnswers.TryGetValue(question.Id, out var selected);
            var isCorrect = selected.HasValue && selected.Value == question.CorrectOption;
            if (isCorrect)
            {
                correctCount++;
            }

            results.Add(new GradedAnswerItem(
                question.Id,
                question.AwsDomain,
                question.QuestionText,
                selected,
                question.CorrectOption,
                isCorrect,
                question.Explanation));
        }

        var total = questions.Count;
        var scorePercent = total == 0 ? 0 : (int)Math.Round(correctCount * 100.0 / total);

        var breakdown = results
            .GroupBy(r => r.AwsDomain)
            .OrderBy(g => g.Key)
            .Select(g =>
            {
                var groupTotal = g.Count();
                var groupCorrect = g.Count(x => x.IsCorrect);
                var percent = (int)Math.Round(groupCorrect * 100.0 / groupTotal);
                return new DomainScoreItem(g.Key, groupTotal, groupCorrect, percent);
            })
            .ToList();

        return new GradedExamSummary(total, correctCount, scorePercent, breakdown, results);
    }
}
