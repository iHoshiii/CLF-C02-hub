namespace Review.Core.Services;

// Validates public community reviewer submissions including max Markdown length and optional URL.
public static class SubmissionValidator
{
    public const int MaxTitleLength = 200;
    public const int MaxSubmittedByLength = 120;
    public const int MaxSourceUrlLength = 500;
    public const int MaxMarkdownLength = 25_000;

    public static string? Validate(
        string? title,
        string? contentMarkdown,
        string? submittedBy,
        string? sourceUrl)
    {
        if (string.IsNullOrWhiteSpace(title) || title.Trim().Length > MaxTitleLength)
        {
            return $"Title is required and must be at most {MaxTitleLength} characters.";
        }

        if (string.IsNullOrWhiteSpace(contentMarkdown))
        {
            return "Markdown content is required.";
        }

        if (contentMarkdown.Length > MaxMarkdownLength)
        {
            return $"Markdown content cannot exceed {MaxMarkdownLength} characters.";
        }

        if (string.IsNullOrWhiteSpace(submittedBy) || submittedBy.Trim().Length > MaxSubmittedByLength)
        {
            return $"Contributor name is required and must be at most {MaxSubmittedByLength} characters.";
        }

        if (!string.IsNullOrWhiteSpace(sourceUrl))
        {
            var trimmedUrl = sourceUrl.Trim();
            if (trimmedUrl.Length > MaxSourceUrlLength
                || !Uri.TryCreate(trimmedUrl, UriKind.Absolute, out var uri)
                || (uri.Scheme != Uri.UriSchemeHttp && uri.Scheme != Uri.UriSchemeHttps))
            {
                return "Source URL must be a valid http or https link.";
            }
        }

        return null;
    }
}
