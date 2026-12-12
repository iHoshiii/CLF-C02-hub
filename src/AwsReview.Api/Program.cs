using System.Text.Json.Serialization;
using AwsReview.Api.Endpoints;
using AwsReview.Api.Extensions;
using AwsReview.Infrastructure;

var builder = WebApplication.CreateBuilder(args);

builder.Services.ConfigureHttpJsonOptions(options =>
{
    options.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
});

builder.Services.AddInfrastructure(builder.Configuration);
builder.Services.AddJwtAuth(builder.Configuration);
builder.Services.AddApiRateLimiting();
builder.Services.AddFrontendCors(builder.Configuration);
builder.Services.AddApiOpenApi();

if (builder.Environment.IsDevelopment())
{
    builder.Services.AddHostedService<ViteDevServerService>();
}

var app = builder.Build();

app.UseApiOpenApi();
app.UseCors(CorsExtensions.FrontendPolicy);
app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();

app.MapHealthEndpoints();
app.MapAdminAuthEndpoints();

app.Run();

// Expose Program class for WebApplicationFactory integration testing.
public partial class Program;
