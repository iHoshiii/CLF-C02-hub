namespace AwsReview.Api.Endpoints;

// Exposes health check endpoint for verifying backend and Vite proxy connectivity.
public static class HealthEndpoints
{
    public static IEndpointRouteBuilder MapHealthEndpoints(this IEndpointRouteBuilder endpoints)
    {
        endpoints.MapGet("/api/health", (IHostEnvironment environment) => Results.Ok(new
        {
            status = "Healthy",
            environment = environment.EnvironmentName,
            timestampUtc = DateTimeOffset.UtcNow
        }))
        .WithName("GetHealth")
        .WithTags("System");

        return endpoints;
    }
}
