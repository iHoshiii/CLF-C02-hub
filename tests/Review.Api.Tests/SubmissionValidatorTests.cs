using Review.Core.Services;
using Xunit;

namespace Review.Api.Tests;

// Verifies validation rules for public community reviewer submissions.
public class SubmissionValidatorTests
{
    [Fact]
    public void Validate_RejectsMarkdownExceedingMaxLength()
    {
        var oversized = new string('a', SubmissionValidator.MaxMarkdownLength + 1);
        var error = SubmissionValidator.Validate("Valid Title", oversized, "Hoshi", null);

        Assert.NotNull(error);
        Assert.Contains("cannot exceed", error);
    }

    [Fact]
    public void Validate_RejectsInvalidSourceUrlScheme()
    {
        var error = SubmissionValidator.Validate("Valid Title", "# Notes", "Hoshi", "javascript:alert(1)");

        Assert.NotNull(error);
        Assert.Contains("http or https", error);
    }

    [Fact]
    public void Validate_AcceptsValidSubmission()
    {
        var error = SubmissionValidator.Validate(
            "IAM Best Practices",
            "## IAM\n- Enable MFA",
            "Hoshi",
            "https://docs.aws.amazon.com/IAM/latest/UserGuide/");

        Assert.Null(error);
    }
}
