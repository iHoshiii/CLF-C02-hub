namespace AwsReview.Api.Contracts;

// Response payload containing the issued JWT Bearer token for admin sessions.
public sealed record AdminLoginResponse(string AccessToken, string TokenType, DateTimeOffset ExpiresAtUtc);
