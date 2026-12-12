using AwsReview.Core.Entities;
using Microsoft.EntityFrameworkCore;

namespace AwsReview.Infrastructure.Data;

// Primary EF Core database context for the AWS CLF-C02 review hub.
public class AwsReviewDbContext(DbContextOptions<AwsReviewDbContext> options) : DbContext(options)
{
    public DbSet<ReviewerNote> ReviewerNotes => Set<ReviewerNote>();

    public DbSet<ExamQuestion> ExamQuestions => Set<ExamQuestion>();

    public DbSet<AdminUser> AdminUsers => Set<AdminUser>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(AwsReviewDbContext).Assembly);
    }
}
