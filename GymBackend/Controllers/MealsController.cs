using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using GymBackend.Data;
using GymBackend.DTOs;
using GymBackend.Models;

namespace GymBackend.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class MealsController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public MealsController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<List<MealDto>>> GetMeals()
    {
        var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (userId == null) return Unauthorized();

        var meals = await _context.Meals
            .Include(m => m.FoodItems)
            .Where(m => m.UserId == userId)
            .OrderByDescending(m => m.Date)
            .Select(m => new MealDto
            {
                Id = m.Id,
                Date = m.Date,
                MealType = m.MealType,
                Notes = m.Notes,
                FoodItems = m.FoodItems.Select(f => new FoodItemDto
                {
                    Id = f.Id,
                    Name = f.Name,
                    Quantity = f.Quantity,
                    Calories = f.Calories,
                    Protein = f.Protein,
                    Carbs = f.Carbs,
                    Fat = f.Fat
                }).ToList()
            })
            .ToListAsync();

        return Ok(meals);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<MealDto>> GetMeal(int id)
    {
        var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (userId == null) return Unauthorized();

        var meal = await _context.Meals
            .Include(m => m.FoodItems)
            .FirstOrDefaultAsync(m => m.Id == id && m.UserId == userId);

        if (meal == null) return NotFound();

        return Ok(new MealDto
        {
            Id = meal.Id,
            Date = meal.Date,
            MealType = meal.MealType,
            Notes = meal.Notes,
            FoodItems = meal.FoodItems.Select(f => new FoodItemDto
            {
                Id = f.Id,
                Name = f.Name,
                Quantity = f.Quantity,
                Calories = f.Calories,
                Protein = f.Protein,
                Carbs = f.Carbs,
                Fat = f.Fat
            }).ToList()
        });
    }

    [HttpPost]
    public async Task<ActionResult<MealDto>> CreateMeal(CreateMealDto dto)
    {
        var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (userId == null) return Unauthorized();

        var meal = new Meal
        {
            UserId = userId,
            Date = dto.Date,
            MealType = dto.MealType,
            Notes = dto.Notes,
            FoodItems = dto.FoodItems.Select(f => new FoodItem
            {
                Name = f.Name,
                Quantity = f.Quantity,
                Calories = f.Calories,
                Protein = f.Protein,
                Carbs = f.Carbs,
                Fat = f.Fat
            }).ToList()
        };

        _context.Meals.Add(meal);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetMeal), new { id = meal.Id }, new MealDto
        {
            Id = meal.Id,
            Date = meal.Date,
            MealType = meal.MealType,
            Notes = meal.Notes,
            FoodItems = meal.FoodItems.Select(f => new FoodItemDto
            {
                Id = f.Id,
                Name = f.Name,
                Quantity = f.Quantity,
                Calories = f.Calories,
                Protein = f.Protein,
                Carbs = f.Carbs,
                Fat = f.Fat
            }).ToList()
        });
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteMeal(int id)
    {
        var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (userId == null) return Unauthorized();

        var meal = await _context.Meals
            .FirstOrDefaultAsync(m => m.Id == id && m.UserId == userId);

        if (meal == null) return NotFound();

        _context.Meals.Remove(meal);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}