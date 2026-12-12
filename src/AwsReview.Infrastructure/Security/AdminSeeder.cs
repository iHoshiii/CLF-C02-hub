using AwsReview.Core.Entities;
using AwsReview.Core.Interfaces;
using AwsReview.Core.Options;
using AwsReview.Infrastructure.Data;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace AwsReview.Infrastructure.Security;

// Seeds an initial AdminUser from configuration/environment variables if not already present.
public class AdminSeeder(
    AwsReviewDbContext dbContext,
    IPasswordHasher<AdminUser> passwordHasher,
    IOptions<AdminSeedOptions> seedOptions,
    ILogger<AdminSeeder> logger) : IAdminSeeder
{
    private readonly AdminSeedOptions _seedOptions = seedOptions.Value;

    public async Task SeedAsync(CancellationToken cancellationToken = default)
    {
        if (string.IsNullOrWhiteSpace(_seedOptions.Email) || string.IsNullOrWhiteSpace(_seedOptions.Password))
        {
            logger.LogInformation("AdminSeed credentials not configured; skipping initial admin seed.");
            return;
        }

        var normalizedEmail = _seedOptions.Email.Trim().ToLowerInvariant();
        var exists = await dbContext.AdminUsers
            .AnyAsync(u => u.Email == normalizedEmail, cancellationToken);

        if (exists)
        {
            return;
        }

        var admin = new AdminUser
        {
            Email = normalizedEmail,
            CreatedAt = DateTimeOffset.UtcNow
        };
        admin.PasswordHash = passwordHasher.HashPassword(admin, _seedOptions.Password);

        dbContext.AdminUsers.Add(admin);
        await dbContext.SaveChangesAsync(cancellationToken);
        logger.LogInformation("Seeded initial admin user {Email}.", normalizedEmail);
    }
}
