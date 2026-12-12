namespace AwsReview.Core.Interfaces;

// Ensures an initial admin account exists when configured via environment variables.
public interface IAdminSeeder
{
    Task SeedAsync(CancellationToken cancellationToken = default);
}
