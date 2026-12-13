namespace Review.Api.Contracts;

// Single track order item used by PATCH /api/admin/reviewers/reorder.
public sealed record ReorderTrackItem(int Id, int TrackOrder);
