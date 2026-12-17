using Microsoft.EntityFrameworkCore;
using Review.Api.Contracts;
using Review.Api.Extensions;
using Review.Core.Entities;
using Review.Core.Enums;
using Review.Core.Services;
using Review.Infrastructure.Data;

namespace Review.Api.Endpoints;

// Maps public Study Track, Reviewer Library, and rate-limited community submission endpoints.
public static class PublicReviewerEndpoints
{
    public static IEndpointRouteBuilder MapPublicReviewerEndpoints(this IEndpointRouteBuilder endpoints)
    {
        endpoints.MapGet("/api/track", async (
            ReviewDbContext dbContext,
            CancellationToken cancellationToken) =>
        {
            var track = await dbContext.ReviewerNotes
                .AsNoTracking()
                .Where(n => n.ApprovalStatus == ApprovalStatus.Approved && n.IsOfficialTrack)
                .OrderBy(n => n.TrackOrder)
                .ThenBy(n => n.Id)
                .Select(n => ReviewerNoteDto.FromEntity(n))
                .ToListAsync(cancellationToken);

            return Results.Ok(track);
        })
        .WithName("GetOfficialStudyTrack")
        .WithTags("Public Reviewers");

        endpoints.MapGet("/api/reviewers", async (
            AwsDomain? domain,
            string? search,
            bool? officialOnly,
            ReviewDbContext dbContext,
            CancellationToken cancellationToken) =>
        {
            var query = dbContext.ReviewerNotes
                .AsNoTracking()
                .Where(n => n.ApprovalStatus == ApprovalStatus.Approved);

            if (domain.HasValue)
            {
                query = query.Where(n => n.AwsDomain == domain.Value);
            }

            if (officialOnly == true)
            {
                query = query.Where(n => n.IsOfficialTrack);
            }

            if (!string.IsNullOrWhiteSpace(search))
            {
                var term = search.Trim();
                query = query.Where(n =>
                    n.Title.Contains(term) ||
                    n.ContentMarkdown.Contains(term) ||
                    n.SubmittedBy.Contains(term));
            }

            var notes = await query
                .OrderByDescending(n => n.IsOfficialTrack)
                .ThenBy(n => n.TrackOrder)
                .ThenByDescending(n => n.UpdatedAt)
                .Select(n => ReviewerNoteDto.FromEntity(n))
                .ToListAsync(cancellationToken);

            return Results.Ok(notes);
        })
        .WithName("GetApprovedReviewers")
        .WithTags("Public Reviewers");

        endpoints.MapGet("/api/reviewers/{id:int}", async (
            int id,
            ReviewDbContext dbContext,
            CancellationToken cancellationToken) =>
        {
            var note = await dbContext.ReviewerNotes
                .AsNoTracking()
                .FirstOrDefaultAsync(
                    n => n.Id == id && n.ApprovalStatus == ApprovalStatus.Approved,
                    cancellationToken);

            return note is null ? Results.NotFound() : Results.Ok(ReviewerNoteDto.FromEntity(note));
        })
        .WithName("GetApprovedReviewerById")
        .WithTags("Public Reviewers");

        endpoints.MapPost("/api/reviewers/submit", async (
            SubmitReviewerRequest request,
            ReviewDbContext dbContext,
            CancellationToken cancellationToken) =>
        {
            var error = SubmissionValidator.Validate(
                request.Title,
                request.ContentMarkdown,
                request.SubmittedBy,
                request.SourceUrl);

            if (error is not null)
            {
                return Results.BadRequest(new { error });
            }

            var now = DateTimeOffset.UtcNow;
            var note = new ReviewerNote
            {
                Title = request.Title.Trim(),
                ContentMarkdown = request.ContentMarkdown,
                AwsDomain = request.AwsDomain,
                IsOfficialTrack = false,
                TrackStatus = TrackStatus.Planned,
                TrackOrder = 0,
                ApprovalStatus = ApprovalStatus.Pending,
                SubmittedBy = request.SubmittedBy.Trim(),
                SourceUrl = string.IsNullOrWhiteSpace(request.SourceUrl) ? null : request.SourceUrl.Trim(),
                CreatedAt = now,
                UpdatedAt = now
            };

            dbContext.ReviewerNotes.Add(note);
            await dbContext.SaveChangesAsync(cancellationToken);

            return Results.Created($"/api/reviewers/{note.Id}", ReviewerNoteDto.FromEntity(note));
        })
        // Restricted to authenticated admins until public community submissions are re-enabled.
        .RequireAuthorization()
        .RequireRateLimiting(RateLimitingExtensions.PublicSubmissionPolicy)
        .WithName("SubmitCommunityReviewer")
        .WithTags("Public Reviewers");

        return endpoints;
    }
}
