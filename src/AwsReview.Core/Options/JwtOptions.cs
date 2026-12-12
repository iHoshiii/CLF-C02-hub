namespace AwsReview.Core.Options;

// Configuration settings for issuing and validating admin JWT Bearer tokens.
public class JwtOptions
{
    public const string SectionName = "Jwt";

    public string Issuer { get; set; } = "AwsReview.Api";

    public string Audience { get; set; } = "AwsReview.Client";

    public string SigningKey { get; set; } = string.Empty;

    public int ExpirationMinutes { get; set; } = 120;
}
