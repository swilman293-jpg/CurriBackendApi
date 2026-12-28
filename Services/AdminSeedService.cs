using CurriBackendApi.Data;
using CurriBackendApi.Models;
using Microsoft.EntityFrameworkCore;

namespace CurriBackendApi.Services;

public static class AdminSeedService
{
    public static void SeedIfConfigured(WebApplication app)
    {
        var email = app.Configuration["AdminSeed:Email"];
        var password = app.Configuration["AdminSeed:Password"];

        if (string.IsNullOrWhiteSpace(email) || string.IsNullOrWhiteSpace(password))
        {
            return;
        }

        if (password.Length < 8)
        {
            app.Logger.LogWarning(
                "AdminSeed:Password is shorter than 8 characters. Skipping admin seed.");
            return;
        }

        var normalizedEmail = email.Trim();

        try
        {
            using var scope = app.Services.CreateScope();
            var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
            Seed(context, normalizedEmail, password, app.Logger);
        }
        catch (Exception ex)
        {
            app.Logger.LogError(ex, "Failed to seed or reset the admin account.");
        }
    }

    private static void Seed(
        ApplicationDbContext context,
        string email,
        string password,
        ILogger logger)
    {
        var emailLower = email.ToLowerInvariant();
        var adminUser = context.admin_users
            .FirstOrDefault(user => user.Email.ToLower() == emailLower);

        var passwordHash = BCrypt.Net.BCrypt.HashPassword(password);

        if (adminUser is not null)
        {
            adminUser.PasswordHash = passwordHash;
            adminUser.Role = "Admin";
            adminUser.IsActive = true;
            context.SaveChanges();
            logger.LogInformation("Admin account updated for {Email}.", email);
            return;
        }

        context.admin_users.Add(new AdminUser
        {
            Email = email,
            PasswordHash = passwordHash,
            Role = "Admin",
            IsActive = true,
            CreatedAt = DateTime.UtcNow
        });
        context.SaveChanges();
        logger.LogInformation("Admin account seeded for {Email}.", email);
    }
}
