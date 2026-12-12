namespace AwsReview.Api.Contracts;

// Request payload for POST /api/admin/login.
public sealed record AdminLoginRequest(string Email, string Password);
