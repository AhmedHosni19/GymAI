namespace GymBackend.DTOs;

public class ChatRequest
{
    public string Prompt { get; set; } = string.Empty;
}

public class ChatResponseDto
{
    public string Response { get; set; } = string.Empty;
    public int ChatId { get; set; }
}

public class ChatHistoryDto
{
    public int Id { get; set; }
    public string Prompt { get; set; } = string.Empty;
    public string Response { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}