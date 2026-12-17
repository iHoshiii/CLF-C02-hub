using Review.Core.Enums;

namespace Review.Core.Services;

// Per-domain accuracy tally inside a graded practice exam.
public sealed record DomainScoreItem(
    AwsDomain AwsDomain,
    int Total,
    int Correct,
    int Percent);
