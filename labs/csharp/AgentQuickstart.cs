// Track 5 Lab — Vendor-Neutral C# / .NET 9 AI Quickstart via Microsoft.Extensions.AI
// Works locally at $0 with Ollama, or swaps cleanly to OpenAI / Gemini / Claude via IChatClient.
using Microsoft.Extensions.AI;

var endpoint = Environment.GetEnvironmentVariable("OLLAMA_URL") ?? "http://127.0.0.1:11434";
var model = Environment.GetEnvironmentVariable("OLLAMA_MODEL") ?? "llama3.2:8b";

IChatClient client = new OllamaChatClient(new Uri(endpoint), model);

var messages = new List<ChatMessage>
{
    new(ChatRole.System, "You are a concise, vendor-neutral AI systems architect."),
    new(ChatRole.User, "Explain how 4-bit GGUF quantization fits an 8B model onto a laptop in 2 sentences.")
};

var response = await client.GetResponseAsync(messages);
Console.WriteLine(response.Text);
