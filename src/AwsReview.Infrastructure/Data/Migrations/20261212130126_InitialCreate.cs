using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace AwsReview.Infrastructure.Data.Migrations;

/// <inheritdoc />
public partial class _20261212130126_InitialCreate : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "AdminUsers",
            columns: table => new
            {
                Id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                Email = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: false),
                PasswordHash = table.Column<string>(type: "nvarchar(512)", maxLength: 512, nullable: false),
                CreatedAt = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_AdminUsers", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "ReviewerNotes",
            columns: table => new
            {
                Id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                Title = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                ContentMarkdown = table.Column<string>(type: "nvarchar(max)", nullable: false),
                AwsDomain = table.Column<string>(type: "nvarchar(32)", maxLength: 32, nullable: false),
                IsOfficialTrack = table.Column<bool>(type: "bit", nullable: false),
                TrackStatus = table.Column<string>(type: "nvarchar(24)", maxLength: 24, nullable: false),
                TrackOrder = table.Column<int>(type: "int", nullable: false),
                ApprovalStatus = table.Column<string>(type: "nvarchar(24)", maxLength: 24, nullable: false),
                SubmittedBy = table.Column<string>(type: "nvarchar(120)", maxLength: 120, nullable: false),
                SourceUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                CreatedAt = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: false),
                UpdatedAt = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_ReviewerNotes", x => x.Id);
            });

        migrationBuilder.CreateTable(
            name: "ExamQuestions",
            columns: table => new
            {
                Id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                ReviewerNoteId = table.Column<int>(type: "int", nullable: true),
                AwsDomain = table.Column<string>(type: "nvarchar(32)", maxLength: 32, nullable: false),
                QuestionText = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: false),
                OptionA = table.Column<string>(type: "nvarchar(400)", maxLength: 400, nullable: false),
                OptionB = table.Column<string>(type: "nvarchar(400)", maxLength: 400, nullable: false),
                OptionC = table.Column<string>(type: "nvarchar(400)", maxLength: 400, nullable: false),
                OptionD = table.Column<string>(type: "nvarchar(400)", maxLength: 400, nullable: false),
                CorrectOption = table.Column<string>(type: "nvarchar(4)", maxLength: 4, nullable: false),
                Explanation = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: false),
                IsPublished = table.Column<bool>(type: "bit", nullable: false),
                CreatedAt = table.Column<DateTimeOffset>(type: "datetimeoffset", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_ExamQuestions", x => x.Id);
                table.ForeignKey(
                    name: "FK_ExamQuestions_ReviewerNotes_ReviewerNoteId",
                    column: x => x.ReviewerNoteId,
                    principalTable: "ReviewerNotes",
                    principalColumn: "Id",
                    onDelete: ReferentialAction.SetNull);
            });

        migrationBuilder.CreateIndex(
            name: "IX_AdminUsers_Email",
            table: "AdminUsers",
            column: "Email",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_ExamQuestions_IsPublished_AwsDomain",
            table: "ExamQuestions",
            columns: new[] { "IsPublished", "AwsDomain" });

        migrationBuilder.CreateIndex(
            name: "IX_ExamQuestions_ReviewerNoteId",
            table: "ExamQuestions",
            column: "ReviewerNoteId");

        migrationBuilder.CreateIndex(
            name: "IX_ReviewerNotes_ApprovalStatus_AwsDomain",
            table: "ReviewerNotes",
            columns: new[] { "ApprovalStatus", "AwsDomain" });

        migrationBuilder.CreateIndex(
            name: "IX_ReviewerNotes_IsOfficialTrack_TrackOrder",
            table: "ReviewerNotes",
            columns: new[] { "IsOfficialTrack", "TrackOrder" });
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "AdminUsers");

        migrationBuilder.DropTable(
            name: "ExamQuestions");

        migrationBuilder.DropTable(
            name: "ReviewerNotes");
    }
}
