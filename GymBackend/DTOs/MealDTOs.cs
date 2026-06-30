namespace GymBackend.DTOs;

public class MealDto
{
    public int Id { get; set; }
    public DateTime Date { get; set; }
    public string MealType { get; set; } = string.Empty;
    public string? Notes { get; set; }
    public List<FoodItemDto> FoodItems { get; set; } = new();
    public double TotalCalories => FoodItems.Sum(f => f.Calories);
    public double TotalProtein => FoodItems.Sum(f => f.Protein);
    public double TotalCarbs => FoodItems.Sum(f => f.Carbs);
    public double TotalFat => FoodItems.Sum(f => f.Fat);
}

public class FoodItemDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public double Quantity { get; set; }
    public double Calories { get; set; }
    public double Protein { get; set; }
    public double Carbs { get; set; }
    public double Fat { get; set; }
}

public class CreateMealDto
{
    public DateTime Date { get; set; } = DateTime.UtcNow;
    public string MealType { get; set; } = string.Empty;
    public string? Notes { get; set; }
    public List<CreateFoodItemDto> FoodItems { get; set; } = new();
}

public class CreateFoodItemDto
{
    public string Name { get; set; } = string.Empty;
    public double Quantity { get; set; }
    public double Calories { get; set; }
    public double Protein { get; set; }
    public double Carbs { get; set; }
    public double Fat { get; set; }
}