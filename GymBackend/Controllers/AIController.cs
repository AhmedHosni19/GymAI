using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using GymBackend.Data;
using GymBackend.DTOs;
using GymBackend.Models;
using GymBackend.Services;

namespace GymBackend.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class AIController : ControllerBase
{
    private readonly AIService _aiService;
    private readonly ApplicationDbContext _context;

    public AIController(AIService aiService, ApplicationDbContext context)
    {
        _aiService = aiService;
        _context = context;
    }

    [HttpPost("chat")]
    public async Task<ActionResult<ChatResponseDto>> Chat([FromBody] ChatRequest request)
    {
        var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (userId == null) return Unauthorized();

        var user = await _context.Users.FindAsync(userId);
        if (user == null) return NotFound();

        var userContext = $"Age: {user.Age}, Weight: {user.Weight}kg, Height: {user.Height}cm, Goal: {user.Goal}";
        
        var response = await _aiService.GetAIResponseAsync(request.Prompt, userContext);

        var chat = new AIChat
        {
            UserId = userId,
            Prompt = request.Prompt,
            Response = response
        };

        _context.AIChats.Add(chat);
        await _context.SaveChangesAsync();

        return Ok(new ChatResponseDto { Response = response, ChatId = chat.Id });
    }

    [HttpGet("history")]
    public async Task<ActionResult<List<ChatHistoryDto>>> GetHistory()
    {
        var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (userId == null) return Unauthorized();

        var history = await _context.AIChats
            .Where(a => a.UserId == userId)
            .OrderBy(a => a.CreatedAt)
            .Take(50)
            .Select(a => new ChatHistoryDto
            {
                Id = a.Id,
                Prompt = a.Prompt,
                Response = a.Response,
                CreatedAt = a.CreatedAt
            })
            .ToListAsync();

        return Ok(history);
    }
}
