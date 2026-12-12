using AwsReview.Core.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace AwsReview.Infrastructure.Data.Configurations;

// Configures table schema, indexes, and enum conversions for ReviewerNote.
public class ReviewerNoteConfiguration : IEntityTypeConfiguration<ReviewerNote>
{
    public void Configure(EntityTypeBuilder<ReviewerNote> builder)
    {
        builder.ToTable("ReviewerNotes");
        builder.HasKey(n => n.Id);

        builder.Property(n => n.Title)
            .IsRequired()
            .HasMaxLength(200);

        builder.Property(n => n.ContentMarkdown)
            .IsRequired();

        builder.Property(n => n.AwsDomain)
            .IsRequired()
            .HasConversion<string>()
            .HasMaxLength(32);

        builder.Property(n => n.TrackStatus)
            .IsRequired()
            .HasConversion<string>()
            .HasMaxLength(24);

        builder.Property(n => n.ApprovalStatus)
            .IsRequired()
            .HasConversion<string>()
            .HasMaxLength(24);

        builder.Property(n => n.SubmittedBy)
            .IsRequired()
            .HasMaxLength(120);

        builder.Property(n => n.SourceUrl)
            .HasMaxLength(500);

        builder.HasIndex(n => new { n.ApprovalStatus, n.AwsDomain });
        builder.HasIndex(n => new { n.IsOfficialTrack, n.TrackOrder });
    }
}
