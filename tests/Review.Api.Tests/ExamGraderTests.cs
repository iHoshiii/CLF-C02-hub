using Review.Core.Entities;
using Review.Core.Enums;
using Review.Core.Services;
using Xunit;

namespace Review.Api.Tests;

// Verifies overall score and per-domain breakdown calculations in ExamGrader.
public class ExamGraderTests
{
    [Fact]
    public void Grade_ComputesScoreAndDomainBreakdownAccurately()
    {
        var questions = new[]
        {
            new ExamQuestion { Id = 1, AwsDomain = AwsDomain.Security, CorrectOption = ExamOption.B, Explanation = "Customer patches EC2 OS." },
            new ExamQuestion { Id = 2, AwsDomain = AwsDomain.Security, CorrectOption = ExamOption.A, Explanation = "IAM roles avoid static keys." },
            new ExamQuestion { Id = 3, AwsDomain = AwsDomain.Billing, CorrectOption = ExamOption.D, Explanation = "Budgets alert on cost thresholds." }
        };

        var answers = new Dictionary<int, ExamOption?>
        {
            [1] = ExamOption.B,
            [2] = ExamOption.C,
            [3] = ExamOption.D
        };

        var summary = ExamGrader.Grade(questions, answers);

        Assert.Equal(3, summary.TotalQuestions);
        Assert.Equal(2, summary.CorrectCount);
        Assert.Equal(67, summary.ScorePercent);
        Assert.Equal(2, summary.DomainBreakdown.Count);
        Assert.Equal(50, summary.DomainBreakdown.Single(d => d.AwsDomain == AwsDomain.Security).Percent);
        Assert.Equal(100, summary.DomainBreakdown.Single(d => d.AwsDomain == AwsDomain.Billing).Percent);
    }
}
