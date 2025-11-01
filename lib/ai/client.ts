import OpenAI from "openai";
import { GoogleGenerativeAI } from "@google/generative-ai";
import Anthropic from "@anthropic-ai/sdk";

// Initialize AI clients
const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

const gemini = process.env.GOOGLE_AI_API_KEY
  ? new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY)
  : null;

const claude = process.env.ANTHROPIC_API_KEY
  ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  : null;

export interface AIResponse<T> {
  data: T;
  provider: "openai" | "gemini" | "claude";
}

export async function categorizeTransaction(
  description: string,
  amount: number
): Promise<AIResponse<{ category: string; confidence: number }>> {
  // Try OpenAI first
  if (openai) {
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content:
              "You are a financial transaction categorizer. Return only the category name in JSON format: {category: string, confidence: number}",
          },
          {
            role: "user",
            content: `Categorize this transaction: ${description}, Amount: $${amount}`,
          },
        ],
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      return { data: result, provider: "openai" };
    } catch (error) {
      console.error("OpenAI error:", error);
    }
  }

  // Fallback to Gemini
  if (gemini) {
    try {
      const model = gemini.getGenerativeModel({ model: "gemini-pro" });
      const prompt = `Categorize this transaction: ${description}, Amount: $${amount}. Return JSON: {category: string, confidence: number}`;

      const result = await model.generateContent(prompt);
      const response = result.response.text();
      const data = JSON.parse(response);
      return { data, provider: "gemini" };
    } catch (error) {
      console.error("Gemini error:", error);
    }
  }

  // Fallback to Claude
  if (claude) {
    try {
      const message = await claude.messages.create({
        model: "claude-3-opus-20240229",
        max_tokens: 1024,
        messages: [
          {
            role: "user",
            content: `Categorize this transaction: ${description}, Amount: $${amount}. Return JSON: {category: string, confidence: number}`,
          },
        ],
      });

      const content = message.content[0];
      if ("text" in content) {
        const data = JSON.parse(content.text);
        return { data, provider: "claude" };
      }
    } catch (error) {
      console.error("Claude error:", error);
    }
  }

  // Final fallback
  return {
    data: { category: "Uncategorized", confidence: 0 },
    provider: "claude",
  };
}

export async function generateAIResponse(
  message: string,
  context?: any
): Promise<AIResponse<string>> {
  // Similar fallback logic for chat responses
  // Try OpenAI -> Gemini -> Claude

  if (openai) {
    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content:
              "You are a helpful financial assistant. Provide advice based on the user's financial context.",
          },
          { role: "user", content: message },
        ],
      });

      return {
        data: response.choices[0].message.content || "",
        provider: "openai",
      };
    } catch (error) {
      console.error("OpenAI error:", error);
    }
  }

  // Add fallbacks...
  return { data: "AI response unavailable", provider: "claude" };
}
