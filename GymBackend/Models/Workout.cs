namespace GymBackend.Models;

public class Workout
{
    public int Id { get; set; }
    public string UserId { get; set; } = string.Empty;
    public DateTime Date { get; set; } = DateTime.UtcNow;
    public string Name { get; set; } = string.Empty;
    public string? Notes { get; set; }
    public int DurationMinutes { get; set; }
    
    public User? User { get; set; }
    public ICollection<Exercise> Exercises { get; set; } = new List<Exercise>();
}