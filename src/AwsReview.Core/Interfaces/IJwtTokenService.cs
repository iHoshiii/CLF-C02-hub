using AwsReview.Core.Entities;

namespace AwsReview.Core.Interfaces;

// Generates signed JWT Bearer tokens for authenticated admin users.
public interface IJwtTokenService
{
    string CreateToken(AdminUser adminUser);
}
