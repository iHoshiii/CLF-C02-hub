using Review.Core.Enums;

namespace Review.Api.Contracts;

// Admin payload for updating a reviewer note's Official Study Track status.
public sealed record UpdateTrackStatusRequest(TrackStatus TrackStatus);
