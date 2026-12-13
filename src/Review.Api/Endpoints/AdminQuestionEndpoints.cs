using Microsoft.EntityFrameworkCore;
using Review.Api.Contracts;
using Review.Api.Extensions;
using Review.Core.Entities;
using Review.Core.Enums;
using Review.Infrastructure.Data;

namespace Review.Api.Endpoints;

// Maps JWT-protected Admin CRUD endpoints for managing the exam question bank.
public static class AdminQuestionEndpoints
{
    public static IEndpointRouteBuilder MapAdminQuestionEndpoints(this IEndpointRouteBuilder endpoints)
    {
        var group = endpoints
            .MapGroup("/api/admin/questions")
            .RequireAuthorization(AuthExtensions.AdminPolicy)
            .WithTags("Admin Questions");

        group.MapGet("/", async (
            AwsDomain? domain,
            bool? isPublished,
            ReviewDbContext dbContext,
            CancellationToken cancellationToken) =>
        {
            var query = dbContext.ExamQuestions.AsNoTracking();

            if (domain.HasValue)
            {
                query = query.Where(q => q.AwsDomain == domain.Value);
            }

            if (isPublished.HasValue)
            {
                query = query.Where(q => q.IsPublished == isPublished.Value);
            }

            var questions = await query
                .OrderByDescending(q => q.CreatedAt)
                .Select(q => AdminExamQuestionDto.FromEntity(q))
                .ToListAsync(cancellationToken);

            return Results.Ok(questions);
        });

        group.MapPost("/", async (
            AdminUpsertQuestionRequest request,
            ReviewDbContext dbContext,
            CancellationToken cancellationToken) =>
        {
            if (string.IsNullOrWhiteSpace(request.QuestionText)
                || string.IsNullOrWhiteSpace(request.OptionA)
                || string.IsNullOrWhiteSpace(request.OptionB)
                || string.IsNullOrWhiteSpace(request.OptionC)
                || string.IsNullOrWhiteSpace(request.OptionD)
                || string.IsNullOrWhiteSpace(request.Explanation))
            {
                return Results.BadRequest(new { error = "Question text, all 4 options, and explanation are required." });
            }

            var question = new ExamQuestion
            {
                ReviewerNoteId = request.ReviewerNoteId,
                AwsDomain = request.AwsDomain,
                QuestionText = request.QuestionText.Trim(),
                OptionA = request.OptionA.Trim(),
                OptionB = request.OptionB.Trim(),
                OptionC = request.OptionC.Trim(),
                OptionD = request.OptionD.Trim(),
                CorrectOption = request.CorrectOption,
                Explanation = request.Explanation.Trim(),
                IsPublished = request.IsPublished,
                CreatedAt = DateTimeOffset.UtcNow
            };

            dbContext.ExamQuestions.Add(question);
            await dbContext.SaveChangesAsync(cancellationToken);

            return Results.Created($"/api/admin/questions/{question.Id}", AdminExamQuestionDto.FromEntity(question));
        });

        group.MapPut("/{id:int}", async (
            int id,
            AdminUpsertQuestionRequest request,
            ReviewDbContext dbContext,
            CancellationToken cancellationToken) =>
        {
            var question = await dbContext.ExamQuestions.FindAsync([id], cancellationToken);
            if (question is null)
            {
                return Results.NotFound();
            }

            question.ReviewerNoteId = request.ReviewerNoteId;
            question.AwsDomain = request.AwsDomain;
            question.QuestionText = request.QuestionText.Trim();
            question.OptionA = request.OptionA.Trim();
            question.OptionB = request.OptionB.Trim();
            question.OptionC = request.OptionC.Trim();
            question.OptionD = request.OptionD.Trim();
            question.CorrectOption = request.CorrectOption;
            question.Explanation = request.Explanation.Trim();
            question.IsPublished = request.IsPublished;

            await dbContext.SaveChangesAsync(cancellationToken);
            return Results.Ok(AdminExamQuestionDto.FromEntity(question));
        });

        group.MapDelete("/{id:int}", async (
            int id,
            ReviewDbContext dbContext,
            CancellationToken cancellationToken) =>
        {
            var question = await dbContext.ExamQuestions.FindAsync([id], cancellationToken);
            if (question is null)
            {
                return Results.NotFound();
            }

            dbContext.ExamQuestions.Remove(question);
            await dbContext.SaveChangesAsync(cancellationToken);
            return Results.NoContent();
        });

        return endpoints;
    }
}
