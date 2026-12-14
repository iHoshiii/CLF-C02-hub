using Review.Core.Enums;

namespace Review.Api.Contracts;

// Request payload for POST /api/exams/generate.
public sealed record GenerateExamRequest(IReadOnlyList<AwsDomain> Domains, int Count);
