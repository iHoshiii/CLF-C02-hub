using Microsoft.EntityFrameworkCore;
using Review.Api.Contracts;
using Review.Api.Extensions;
using Review.Core.Entities;
using Review.Core.Enums;
using Review.Core.Services;
using Review.Infrastructure.Data;

namespace Review.Api.Endpoints;

// Maps JWT-protected Admin CRUD endpoints for reviewer notes.
public static class AdminReviewerEndpoints
{
    public static IEndpointRouteBuilder MapAdminReviewerEndpoints(this IEndpointRouteBuilder endpoints)
    {
        var group = endpoints
            .MapGroup("/api/admin/reviewers")
            .RequireAuthorization(AuthExtensions.AdminPolicy)
            .WithTags("Admin Reviewers");

        group.MapGet("/", async (
            ApprovalStatus? approvalStatus,
            AwsDomain? domain,
            ReviewDbContext dbContext,
            CancellationToken cancellationToken) =>
        {
            var query = dbContext.ReviewerNotes.AsNoTracking();

            if (approvalStatus.HasValue)
            {
                query = query.Where(n => n.ApprovalStatus == approvalStatus.Value);
            }

            if (domain.HasValue)
            {
                query = query.Where(n => n.AwsDomain == domain.Value);
            }

            var notes = await query
                .OrderByDescending(n => n.IsOfficialTrack)
                .ThenBy(n => n.TrackOrder)
                .ThenByDescending(n => n.UpdatedAt)
                .Select(n => ReviewerNoteDto.FromEntity(n))
                .ToListAsync(cancellationToken);

            return Results.Ok(notes);
        });

        group.MapPost("/", async (
            AdminUpsertReviewerRequest request,
            ReviewDbContext dbContext,
            CancellationToken cancellationToken) =>
        {
            var error = SubmissionValidator.Validate(
                request.Title,
                request.ContentMarkdown,
                string.IsNullOrWhiteSpace(request.SubmittedBy) ? "Admin" : request.SubmittedBy,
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
                IsOfficialTrack = request.IsOfficialTrack,
                TrackStatus = request.TrackStatus,
                TrackOrder = request.TrackOrder,
                ApprovalStatus = ApprovalStatus.Approved,
                SubmittedBy = string.IsNullOrWhiteSpace(request.SubmittedBy) ? "Admin" : request.SubmittedBy.Trim(),
                SourceUrl = string.IsNullOrWhiteSpace(request.SourceUrl) ? null : request.SourceUrl.Trim(),
                CreatedAt = now,
                UpdatedAt = now
            };

            dbContext.ReviewerNotes.Add(note);
            await dbContext.SaveChangesAsync(cancellationToken);

            return Results.Created($"/api/admin/reviewers/{note.Id}", ReviewerNoteDto.FromEntity(note));
        });

        group.MapPut("/{id:int}", async (
            int id,
            AdminUpsertReviewerRequest request,
            ReviewDbContext dbContext,
            CancellationToken cancellationToken) =>
        {
            var note = await dbContext.ReviewerNotes.FindAsync([id], cancellationToken);
            if (note is null)
            {
                return Results.NotFound();
            }

            var error = SubmissionValidator.Validate(
                request.Title,
                request.ContentMarkdown,
                string.IsNullOrWhiteSpace(request.SubmittedBy) ? note.SubmittedBy : request.SubmittedBy,
                request.SourceUrl);

            if (error is not null)
            {
                return Results.BadRequest(new { error });
            }

            note.Title = request.Title.Trim();
            note.ContentMarkdown = request.ContentMarkdown;
            note.AwsDomain = request.AwsDomain;
            note.IsOfficialTrack = request.IsOfficialTrack;
            note.TrackStatus = request.TrackStatus;
            note.TrackOrder = request.TrackOrder;
            note.SubmittedBy = string.IsNullOrWhiteSpace(request.SubmittedBy) ? note.SubmittedBy : request.SubmittedBy.Trim();
            note.SourceUrl = string.IsNullOrWhiteSpace(request.SourceUrl) ? null : request.SourceUrl.Trim();
            note.UpdatedAt = DateTimeOffset.UtcNow;

            await dbContext.SaveChangesAsync(cancellationToken);
            return Results.Ok(ReviewerNoteDto.FromEntity(note));
        });

        group.MapDelete("/{id:int}", async (
            int id,
            ReviewDbContext dbContext,
            CancellationToken cancellationToken) =>
        {
            var note = await dbContext.ReviewerNotes.FindAsync([id], cancellationToken);
            if (note is null)
            {
                return Results.NotFound();
            }

            dbContext.ReviewerNotes.Remove(note);
            await dbContext.SaveChangesAsync(cancellationToken);
            return Results.NoContent();
        });

        return endpoints;
    }
}
