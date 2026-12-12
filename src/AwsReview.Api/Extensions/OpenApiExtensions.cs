namespace AwsReview.Api.Extensions;

// Registers built-in ASP.NET Core OpenAPI document generation and Swagger UI in development.
public static class OpenApiExtensions
{
    public static IServiceCollection AddApiOpenApi(this IServiceCollection services)
    {
        services.AddOpenApi();
        return services;
    }

    public static WebApplication UseApiOpenApi(this WebApplication app)
    {
        if (app.Environment.IsDevelopment())
        {
            app.MapOpenApi();
            app.UseSwaggerUI(options =>
            {
                options.SwaggerEndpoint("/openapi/v1.json", "AWS Review Hub API v1");
                options.RoutePrefix = "swagger";
            });
        }

        return app;
    }
}
