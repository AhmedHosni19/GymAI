using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace GymBackend.Services;

public class AIService
{
    private readonly HttpClient _httpClient;
    private readonly IConfiguration _configuration;

    public AIService(HttpClient httpClient, IConfiguration configuration)
    {
        _httpClient = httpClient;
        _configuration = configuration;
    }

    public async Task<string> GetAIResponseAsync(string prompt, string userContext)
    {
        var apiKey = _configuration["Groq:ApiKey"];
        if (string.IsNullOrEmpty(apiKey))
        {
            return "AI service is not configured. Please set the Groq API key in appsettings.json.";
        }

        var systemPrompt = $@"You are an expert fitness and nutrition AI assistant named GymAI Coach. 
You help users with:
- Personalized workout plans based on their goals (lose weight, gain muscle, maintain fitness)
- Exercise form guidance and technique tips
- Meal planning and nutrition advice
- Calorie tracking and macro-nutrient recommendations
- Answering fitness-related questions

User profile: {userContext}

Keep responses concise, practical, and evidence-based. Use markdown formatting for readability.";

        var requestBody = new
        {
            model = "llama-3.3-70b-versatile",
            messages = new[]
            {
                new { role = "system", content = systemPrompt },
                new { role = "user", content = prompt }
            },
            max_tokens = 500,
            temperature = 0.7
        };

        var json = JsonSerializer.Serialize(requestBody);
        var content = new StringContent(json, Encoding.UTF8, "application/json");

        var url = "https://api.groq.com/openai/v1/chat/completions";

        // Use a new HttpRequestMessage to avoid modifying the shared client's default headers
        var request = new HttpRequestMessage(HttpMethod.Post, url)
        {
            Content = content
        };
        request.Headers.Add("Authorization", $"Bearer {apiKey}");

        try
        {
            var response = await _httpClient.SendAsync(request);
            var responseJson = await response.Content.ReadAsStringAsync();

            if (!response.IsSuccessStatusCode)
            {
                return $"⚠️ AI service error ({response.StatusCode}). Please check your Groq API key or try again later.";
            }

            var result = JsonSerializer.Deserialize<GroqResponse>(responseJson);

            return result?.Choices?.FirstOrDefault()
                ?.Message?.Content ?? "Sorry, I couldn't process that request.";
        }
        catch (Exception ex)
        {
            return $"⚠️ Connection error: {ex.Message}";
        }
    }
}

public class GroqResponse
{
    [JsonPropertyName("choices")]
    public List<Choice>? Choices { get; set; }
}

public class Choice
{
    [JsonPropertyName("message")]
    public Message? Message { get; set; }
}

public class Message
{
    [JsonPropertyName("content")]
    public string? Content { get; set; }
}