using Review.Core.Interfaces;

namespace Review.Api.Extensions;

// Runs startup initialization tasks such as seeding the configured initial admin user.
public static class AppStartupExtensions
{
    public static async Task SeedAdminOnStartupAsync(this WebApplication app)
    {
        using var scope = app.Services.CreateScope();
        var logger = scope.ServiceProvider.GetRequiredService<ILoggerFactory>().CreateLogger("Startup");
        var seeder = scope.ServiceProvider.GetRequiredService<IAdminSeeder>();

        try
        {
            await seeder.SeedAsync();
        }
        catch (Exception ex)
        {
            logger.LogWarning(ex, "Skipped admin seeding at startup because the database could not be reached.");
        }
    }
}
