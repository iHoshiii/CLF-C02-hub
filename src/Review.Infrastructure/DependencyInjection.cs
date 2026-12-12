using Review.Core.Entities;
using Review.Core.Interfaces;
using Review.Infrastructure.Data;
using Review.Infrastructure.Security;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace Review.Infrastructure;

// Registers EF Core SQL Server persistence with Azure SQL Serverless resiliency and security services.
public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        var connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? "Server=(localdb)\\mssqllocaldb;Database=ReviewDb;Trusted_Connection=True;TrustServerCertificate=True;";

        services.AddDbContext<ReviewDbContext>(options =>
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
