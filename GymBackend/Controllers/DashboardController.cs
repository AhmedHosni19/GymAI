using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using GymBackend.Data;

namespace GymBackend.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class DashboardController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public DashboardController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpGet("stats")]
    public async Task<ActionResult> GetStats()
    {
        var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (userId == null) return Unauthorized();

        var now = DateTime.UtcNow;
        var weekAgo = now.AddDays(-7);

        var totalWorkouts = await _context.Workouts.CountAsync(w => w.UserId == userId);
        var weeklyWorkouts = await _context.Workouts.CountAsync(w => w.UserId == userId && w.Date >= weekAgo);
        var totalMeals = await _context.Meals.CountAsync(m => m.UserId == userId);
        
        var recentWorkouts = await _context.Workouts
            .Include(w => w.Exercises)
            .Where(w => w.UserId == userId)
            .OrderByDescending(w => w.Date)
            .Take(5)
            .Select(w => new
            {
                w.Id,
                w.Name,
                w.Date,
                w.DurationMinutes,
                ExerciseCount = w.Exercises.Count
            })
            .ToListAsync();

        var weeklyCalories = await _context.Meals
            .Include(m => m.FoodItems)
            .Where(m => m.UserId == userId && m.Date >= weekAgo)
            .SelectMany(m => m.FoodItems)
            .SumAsync(f => f.Calories);

        return Ok(new
        {
            totalWorkouts,
            weeklyWorkouts,
            totalMeals,
            weeklyCalories,
            recentWorkouts
        });
    }
}