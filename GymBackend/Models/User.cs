using Microsoft.AspNetCore.Identity;

namespace GymBackend.Models;

public class User : IdentityUser
{
    public string? FullName { get; set; }
    public int? Age { get; set; }
    public double? Weight { get; set; }
    public double? Height { get; set; }
    public string? Goal { get; set; } // lose_weight, gain_muscle, maintain, etc.
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}