// Track 5 Lab — Vendor-Neutral Java 21 + Spring AI Quickstart
// Works locally at $0 with Ollama (spring.ai.ollama.base-url=http://127.0.0.1:11434)
// or swaps cleanly to OpenAI / Gemini / Anthropic via Spring AI starters.
package org.kronvex.aiforbeginners;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
public class SpringAiAgentQuickstart {

    private final ChatClient chatClient;

    public SpringAiAgentQuickstart(ChatClient.Builder builder) {
        this.chatClient = builder
                .defaultSystem("You are a concise AI engineering mentor focused on production reliability.")
                .build();
    }

    public String explainConcept(String topic) {
        return chatClient.prompt()
                .user("Explain " + topic + " in two crisp sentences with one practical production tip.")
                .call()
                .content();
    }
}
