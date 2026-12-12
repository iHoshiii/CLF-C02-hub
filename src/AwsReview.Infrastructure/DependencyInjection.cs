using AwsReview.Core.Entities;
using AwsReview.Core.Interfaces;
using AwsReview.Infrastructure.Data;
using AwsReview.Infrastructure.Security;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace AwsReview.Infrastructure;

// Registers EF Core SQL Server persistence with Azure SQL Serverless resiliency and security services.
public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        var connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? "Server=(localdb)\\mssqllocaldb;Database=AwsReviewDb;Trusted_Connection=True;TrustServerCertificate=True;";

        services.AddDbContext<AwsReviewDbContext>(options =>
        {
            options.UseSqlServer(connectionString, sqlOptions =>
            {
                sqlOptions.EnableRetryOnFailure(
                    maxRetryCount: 5,
                    maxRetryDelay: TimeSpan.FromSeconds(30),
                    errorNumbersToAdd: null);
            });
        });

        services.AddScoped<IPasswordHasher<AdminUser>, PasswordHasher<AdminUser>>();
        services.AddScoped<IJwtTokenService, JwtTokenService>();
        services.AddScoped<IAdminSeeder, AdminSeeder>();

        return services;
    }
}
