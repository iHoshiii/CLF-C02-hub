using Microsoft.EntityFrameworkCore;
using Review.Api.Contracts;
using Review.Api.Extensions;
using Review.Core.Enums;
using Review.Core.Services;
using Review.Infrastructure.Data;

namespace Review.Api.Endpoints;

// Maps JWT-protected Admin endpoints for track ordering, status updates, and submission approval.
public static class AdminModerationEndpoints
{
    public static IEndpointRouteBuilder MapAdminModerationEndpoints(this IEndpointRouteBuilder endpoints)
    {
        var group = endpoints
            .MapGroup("/api/admin/reviewers")
            .RequireAuthorization(AuthExtensions.AdminPolicy)
            .WithTags("Admin Moderation");

        group.MapPatch("/reorder", async (
            IReadOnlyList<ReorderTrackItem> items,
            ReviewDbContext dbContext,
            CancellationToken cancellationToken) =>
        {
            var ids = items.Select(i => i.Id).ToArray();
            var notes = await dbContext.ReviewerNotes
                .Where(n => ids.Contains(n.Id))
                .ToListAsync(cancellationToken);

            var orderMap = items.ToDictionary(i => i.Id, i => i.TrackOrder);
            var now = DateTimeOffset.UtcNow;
            foreach (var note in notes)
            {
                note.TrackOrder = orderMap[note.Id];
                note.UpdatedAt = now;
            }

            await dbContext.SaveChangesAsync(cancellationToken);
            return Results.Ok(notes.OrderBy(n => n.TrackOrder).Select(ReviewerNoteDto.FromEntity));
        });

        group.MapPatch("/{id:int}/status", async (
            int id,
            UpdateTrackStatusRequest request,
            ReviewDbContext dbContext,
            CancellationToken cancellationToken) =>
        {
            var note = await dbContext.ReviewerNotes.FindAsync([id], cancellationToken);
            if (note is null)
            {
                return Results.NotFound();
            }

            note.TrackStatus = request.TrackStatus;
            note.UpdatedAt = DateTimeOffset.UtcNow;
            await dbContext.SaveChangesAsync(cancellationToken);
            return Results.Ok(ReviewerNoteDto.FromEntity(note));
        });

        group.MapPatch("/{id:int}/approve", async (
            int id,
            ApproveReviewerRequest? request,
            ReviewDbContext dbContext,
            CancellationToken cancellationToken) =>
        {
            var note = await dbContext.ReviewerNotes.FindAsync([id], cancellationToken);
            if (note is null)
            {
                return Results.NotFound();
            }

            if (request is not null)
            {
                var nextTitle = request.Title ?? note.Title;
                var nextMarkdown = request.ContentMarkdown ?? note.ContentMarkdown;
                var nextSourceUrl = request.SourceUrl ?? note.SourceUrl;
                var error = SubmissionValidator.Validate(nextTitle, nextMarkdown, note.SubmittedBy, nextSourceUrl);
                if (error is not null)
                {
                    return Results.BadRequest(new { error });
                }

                note.Title = nextTitle.Trim();
                note.ContentMarkdown = nextMarkdown;
                note.AwsDomain = request.AwsDomain ?? note.AwsDomain;
                note.IsOfficialTrack = request.IsOfficialTrack ?? note.IsOfficialTrack;
                note.TrackStatus = request.TrackStatus ?? note.TrackStatus;
                note.TrackOrder = request.TrackOrder ?? note.TrackOrder;
                note.SourceUrl = string.IsNullOrWhiteSpace(nextSourceUrl) ? null : nextSourceUrl.Trim();
            }

            note.ApprovalStatus = ApprovalStatus.Approved;
            note.UpdatedAt = DateTimeOffset.UtcNow;
            await dbContext.SaveChangesAsync(cancellationToken);
            return Results.Ok(ReviewerNoteDto.FromEntity(note));
        });

        group.MapPatch("/{id:int}/reject", async (
            int id,
            ReviewDbContext dbContext,
            CancellationToken cancellationToken) =>
        {
            var note = await dbContext.ReviewerNotes.FindAsync([id], cancellationToken);
            if (note is null)
            {
                return Results.NotFound();
            }

            note.ApprovalStatus = ApprovalStatus.Rejected;
            note.UpdatedAt = DateTimeOffset.UtcNow;
            await dbContext.SaveChangesAsync(cancellationToken);
            return Results.Ok(ReviewerNoteDto.FromEntity(note));
        });

        return endpoints;
    }
}
