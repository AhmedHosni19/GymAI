namespace GymBackend.Models;

public class Meal
{
    public int Id { get; set; }
    public string UserId { get; set; } = string.Empty;
    public DateTime Date { get; set; } = DateTime.UtcNow;
    public string MealType { get; set; } = string.Empty; // Breakfast, Lunch, Dinner, Snack
    public string? Notes { get; set; }
    
    public User? User { get; set; }
    public ICollection<FoodItem> FoodItems { get; set; } = new List<FoodItem>();
}