using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace Review.Infrastructure.Data;

// Design-time factory reading ConnectionStrings:DefaultConnection from env vars or Review.Api appsettings.
public class ReviewDbContextFactory : IDesignTimeDbContextFactory<ReviewDbContext>
{
    private const string LocalFallback =
        "Server=(localdb)\\mssqllocaldb;Database=ReviewDb;Trusted_Connection=True;TrustServerCertificate=True;";

    public ReviewDbContext CreateDbContext(string[] args)
    {
        var connectionString = ResolveConnectionString() ?? LocalFallback;

        var optionsBuilder = new DbContextOptionsBuilder<ReviewDbContext>();
        optionsBuilder.UseSqlServer(connectionString, sql =>
        {
            sql.EnableRetryOnFailure(
                maxRetryCount: 5,
                maxRetryDelay: TimeSpan.FromSeconds(30),
                errorNumbersToAdd: null);
        });

        return new ReviewDbContext(optionsBuilder.Options);
    }

    private static string? ResolveConnectionString()
    {
        var envValue = Environment.GetEnvironmentVariable("ConnectionStrings__DefaultConnection");
        if (!string.IsNullOrWhiteSpace(envValue))
        {
            return envValue;
        }

        var cwd = Directory.GetCurrentDirectory();
        string[] candidateDirs =
        [
            cwd,
            Path.Combine(cwd, "src", "Review.Api"),
            Path.GetFullPath(Path.Combine(cwd, "..", "Review.Api"))
        ];

        string[] fileNames = ["appsettings.Development.json", "appsettings.json"];

        foreach (var dir in candidateDirs)
        {
            foreach (var fileName in fileNames)
            {
                var value = TryReadDefaultConnection(Path.Combine(dir, fileName));
                if (!string.IsNullOrWhiteSpace(value))
                {
                    return value;
                }
            }
        }

        return null;
    }

    private static string? TryReadDefaultConnection(string path)
    {
        if (!File.Exists(path))
        {
            return null;
        }

        using var stream = File.OpenRead(path);
        using var document = JsonDocument.Parse(stream);
        if (document.RootElement.TryGetProperty("ConnectionStrings", out var section)
            && section.TryGetProperty("DefaultConnection", out var value))
        {
            return value.GetString();
        }

        return null;
    }
}
