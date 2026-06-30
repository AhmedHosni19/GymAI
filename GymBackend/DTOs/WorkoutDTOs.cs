namespace GymBackend.DTOs;

public class WorkoutDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public DateTime Date { get; set; }
    public string? Notes { get; set; }
    public int DurationMinutes { get; set; }
    public List<ExerciseDto> Exercises { get; set; } = new();
}

public class ExerciseDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public int Sets { get; set; }
    public int Reps { get; set; }
    public double Weight { get; set; }
}

public class CreateWorkoutDto
{
    public string Name { get; set; } = string.Empty;
    public DateTime Date { get; set; } = DateTime.UtcNow;
    public string? Notes { get; set; }
    public int DurationMinutes { get; set; }
    public List<CreateExerciseDto> Exercises { get; set; } = new();
}

public class CreateExerciseDto
{
    public string Name { get; set; } = string.Empty;
    public int Sets { get; set; }
    public int Reps { get; set; }
    public double Weight { get; set; }
}