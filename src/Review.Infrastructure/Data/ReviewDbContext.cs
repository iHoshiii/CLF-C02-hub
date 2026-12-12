using Review.Core.Entities;
using Microsoft.EntityFrameworkCore;

namespace Review.Infrastructure.Data;

// Primary EF Core database context for the AWS CLF-C02 review hub.
public class ReviewDbContext(DbContextOptions<ReviewDbContext> options) : DbContext(options)
{
    public DbSet<ReviewerNote> ReviewerNotes => Set<ReviewerNote>();

    public DbSet<ExamQuestion> ExamQuestions => Set<ExamQuestion>();

    public DbSet<AdminUser> AdminUsers => Set<AdminUser>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(ReviewDbContext).Assembly);
    }
}
