using Microsoft.EntityFrameworkCore;
using Review.Api.Contracts;
using Review.Core.Services;
using Review.Infrastructure.Data;

namespace Review.Api.Endpoints;

// Maps public Practice Exam generation and instant grading endpoints.
public static class PublicExamEndpoints
{
    public static IEndpointRouteBuilder MapPublicExamEndpoints(this IEndpointRouteBuilder endpoints)
    {
        endpoints.MapPost("/api/exams/generate", async (
            GenerateExamRequest request,
            ReviewDbContext dbContext,
            CancellationToken cancellationToken) =>
        {
            if (request.Domains is null || request.Domains.Count == 0)
            {
                return Results.BadRequest(new { error = "Select at least one AWS domain." });
            }

            var count = Math.Clamp(request.Count, 1, 65);
            var selectedDomains = request.Domains.Distinct().ToArray();

            var pool = await dbContext.ExamQuestions
                .AsNoTracking()
                .Where(q => q.IsPublished && selectedDomains.Contains(q.AwsDomain))
                .ToArrayAsync(cancellationToken);

            Random.Shared.Shuffle(pool);

            var selected = pool
                .Take(count)
                .Select(ExamQuestionDto.FromEntity)
                .ToList();

            return Results.Ok(new GenerateExamResponse(pool.Length, selected));
        })
        .WithName("GeneratePracticeExam")
        .WithTags("Practice Exams");

        endpoints.MapPost("/api/exams/grade", async (
            GradeExamRequest request,
            ReviewDbContext dbContext,
            CancellationToken cancellationToken) =>
        {
            if (request.Answers is null || request.Answers.Count == 0)
            {
                return Results.BadRequest(new { error = "Submit at least one question answer." });
            }

            var submittedMap = request.Answers
                .GroupBy(a => a.QuestionId)
                .ToDictionary(g => g.Key, g => g.Last().SelectedOption);

            var questionIds = submittedMap.Keys.ToArray();
            var questions = await dbContext.ExamQuestions
                .AsNoTracking()
                .Where(q => q.IsPublished && questionIds.Contains(q.Id))
                .ToListAsync(cancellationToken);

            var orderedQuestions = request.Answers
                .Select(a => a.QuestionId)
                .Distinct()
                .Select(id => questions.FirstOrDefault(q => q.Id == id))
                .Where(q => q is not null)
                .Cast<Core.Entities.ExamQuestion>()
                .ToList();

            var summary = ExamGrader.Grade(orderedQuestions, submittedMap);
            return Results.Ok(summary);
        })
        .WithName("GradePracticeExam")
        .WithTags("Practice Exams");

        return endpoints;
    }
}
