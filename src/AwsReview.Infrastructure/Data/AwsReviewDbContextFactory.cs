using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace AwsReview.Infrastructure.Data;

// Design-time factory enabling EF Core CLI migrations without requiring a live database connection.
public class AwsReviewDbContextFactory : IDesignTimeDbContextFactory<AwsReviewDbContext>
{
    public AwsReviewDbContext CreateDbContext(string[] args)
    {
        var connectionString =
            Environment.GetEnvironmentVariable("ConnectionStrings__DefaultConnection")
            ?? "Server=(localdb)\\mssqllocaldb;Database=AwsReviewDb;Trusted_Connection=True;TrustServerCertificate=True;";

        var optionsBuilder = new DbContextOptionsBuilder<AwsReviewDbContext>();
        optionsBuilder.UseSqlServer(connectionString, sql =>
        {
            sql.EnableRetryOnFailure(
                maxRetryCount: 5,
                maxRetryDelay: TimeSpan.FromSeconds(30),
                errorNumbersToAdd: null);
        });

        return new AwsReviewDbContext(optionsBuilder.Options);
    }
}
