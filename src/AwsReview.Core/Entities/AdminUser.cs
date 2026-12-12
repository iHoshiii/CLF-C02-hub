namespace AwsReview.Core.Entities;

// Administrator account used to authenticate against JWT-protected admin routes.
public class AdminUser
{
    public int Id { get; set; }

    public string Email { get; set; } = string.Empty;

    public string PasswordHash { get; set; } = string.Empty;

    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
}
