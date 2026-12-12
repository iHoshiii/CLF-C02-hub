using AwsReview.Core.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace AwsReview.Infrastructure.Data.Configurations;

// Configures table schema, foreign key behavior, and enum conversions for ExamQuestion.
public class ExamQuestionConfiguration : IEntityTypeConfiguration<ExamQuestion>
{
    public void Configure(EntityTypeBuilder<ExamQuestion> builder)
    {
        builder.ToTable("ExamQuestions");
        builder.HasKey(q => q.Id);

        builder.Property(q => q.AwsDomain)
            .IsRequired()
            .HasConversion<string>()
            .HasMaxLength(32);

        builder.Property(q => q.QuestionText)
            .IsRequired()
            .HasMaxLength(1000);

        builder.Property(q => q.OptionA)
            .IsRequired()
            .HasMaxLength(400);

        builder.Property(q => q.OptionB)
            .IsRequired()
            .HasMaxLength(400);

        builder.Property(q => q.OptionC)
            .IsRequired()
            .HasMaxLength(400);

        builder.Property(q => q.OptionD)
            .IsRequired()
            .HasMaxLength(400);

        builder.Property(q => q.CorrectOption)
            .IsRequired()
            .HasConversion<string>()
            .HasMaxLength(4);

        builder.Property(q => q.Explanation)
            .IsRequired()
            .HasMaxLength(2000);

        builder.HasOne(q => q.ReviewerNote)
            .WithMany(n => n.ExamQuestions)
            .HasForeignKey(q => q.ReviewerNoteId)
            .OnDelete(DeleteBehavior.SetNull);

        builder.HasIndex(q => new { q.IsPublished, q.AwsDomain });
    }
}
