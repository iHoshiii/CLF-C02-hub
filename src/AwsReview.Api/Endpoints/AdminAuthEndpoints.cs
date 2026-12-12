using AwsReview.Api.Contracts;
using AwsReview.Core.Entities;
using AwsReview.Core.Interfaces;
using AwsReview.Core.Options;
using AwsReview.Infrastructure.Data;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace AwsReview.Api.Endpoints;

// Maps JWT login endpoint for administrators.
public static class AdminAuthEndpoints
{
    public static IEndpointRouteBuilder MapAdminAuthEndpoints(this IEndpointRouteBuilder endpoints)
    {
        endpoints.MapPost("/api/admin/login", async (
            AdminLoginRequest request,
            AwsReviewDbContext dbContext,
            IPasswordHasher<AdminUser> passwordHasher,
            IJwtTokenService jwtTokenService,
            IOptions<JwtOptions> jwtOptions,
            CancellationToken cancellationToken) =>
        {
            var normalizedEmail = request.Email.Trim().ToLowerInvariant();
            var admin = await dbContext.AdminUsers
                .SingleOrDefaultAsync(u => u.Email == normalizedEmail, cancellationToken);

            if (admin is null)
            {
                return Results.Unauthorized();
            }

            var verification = passwordHasher.VerifyHashedPassword(admin, admin.PasswordHash, request.Password);
            if (verification == PasswordVerificationResult.Failed)
            {
                return Results.Unauthorized();
            }

            var token = jwtTokenService.CreateToken(admin);
            var expiresAt = DateTimeOffset.UtcNow.AddMinutes(jwtOptions.Value.ExpirationMinutes);

            return Results.Ok(new AdminLoginResponse(token, "Bearer", expiresAt));
        })
        .WithName("AdminLogin")
        .WithTags("Admin Auth");

        return endpoints;
    }
}
