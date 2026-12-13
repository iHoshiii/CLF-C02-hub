using Review.Api.Contracts;
using Review.Api.Extensions;
using Review.Core.Entities;
using Review.Core.Enums;
using Review.Core.Services;
using Review.Infrastructure.Data;

namespace Review.Api.Endpoints;

// Maps JWT-protected AI-friendly bulk JSON import creating one reviewer and linked exam questions.
public static class AdminImportEndpoints
{
    public static IEndpointRouteBuilder MapAdminImportEndpoints(this IEndpointRouteBuilder endpoints)
    {
        endpoints.MapPost("/api/admin/import", async (
            BulkImportRequest request,
            ReviewDbContext dbContext,
            CancellationToken cancellationToken) =>
        {
            if (request.Reviewer is null)
            {
                return Results.BadRequest(new { error = "Reviewer object is required." });
            }

            var submittedBy = string.IsNullOrWhiteSpace(request.Reviewer.SubmittedBy)
                ? "Admin"
                : request.Reviewer.SubmittedBy;

            var error = SubmissionValidator.Validate(
                request.Reviewer.Title,
                request.Reviewer.ContentMarkdown,
                submittedBy,
                request.Reviewer.SourceUrl);

            if (error is not null)
            {
                return Results.BadRequest(new { error });
            }

            var now = DateTimeOffset.UtcNow;
            var note = new ReviewerNote
            {
                Title = request.Reviewer.Title.Trim(),
                ContentMarkdown = request.Reviewer.ContentMarkdown,
                AwsDomain = request.Reviewer.AwsDomain,
                IsOfficialTrack = request.Reviewer.IsOfficialTrack,
                TrackStatus = request.Reviewer.TrackStatus,
                TrackOrder = request.Reviewer.TrackOrder,
                ApprovalStatus = ApprovalStatus.Approved,
                SubmittedBy = submittedBy.Trim(),
                SourceUrl = string.IsNullOrWhiteSpace(request.Reviewer.SourceUrl)
                    ? null
                    : request.Reviewer.SourceUrl.Trim(),
                CreatedAt = now,
                UpdatedAt = now
            };

            var questions = request.Questions ?? [];
            foreach (var item in questions)
            {
                if (string.IsNullOrWhiteSpace(item.QuestionText)
                    || string.IsNullOrWhiteSpace(item.OptionA)
                    || string.IsNullOrWhiteSpace(item.OptionB)
                    || string.IsNullOrWhiteSpace(item.OptionC)
                    || string.IsNullOrWhiteSpace(item.OptionD)
                    || string.IsNullOrWhiteSpace(item.Explanation))
                {
                    return Results.BadRequest(new { error = "Each imported question requires text, 4 options, and explanation." });
                }

                note.ExamQuestions.Add(new ExamQuestion
                {
                    AwsDomain = item.AwsDomain ?? note.AwsDomain,
                    QuestionText = item.QuestionText.Trim(),
                    OptionA = item.OptionA.Trim(),
                    OptionB = item.OptionB.Trim(),
                    OptionC = item.OptionC.Trim(),
                    OptionD = item.OptionD.Trim(),
                    CorrectOption = item.CorrectOption,
                    Explanation = item.Explanation.Trim(),
                    IsPublished = item.IsPublished,
                    CreatedAt = now
                });
            }

            dbContext.ReviewerNotes.Add(note);
            await dbContext.SaveChangesAsync(cancellationToken);

            var response = new BulkImportResponse(ReviewerNoteDto.FromEntity(note), note.ExamQuestions.Count);
            return Results.Created($"/api/admin/reviewers/{note.Id}", response);
        })
        .RequireAuthorization(AuthExtensions.AdminPolicy)
        .WithName("BulkImportTopic")
        .WithTags("Admin Import");

        return endpoints;
    }
}
