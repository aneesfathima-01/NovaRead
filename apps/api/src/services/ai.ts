import OpenAI from "openai";
import { config } from "../config";

const client = config.openaiApiKey ? new OpenAI({ apiKey: config.openaiApiKey }) : null;

export async function runReadingAssistant(action: string, text: string, language = "English") {
  if (!client) {
    return {
      action,
      result: `AI provider is not configured. Requested ${action} in ${language} for ${text.length} characters.`
    };
  }

  const prompt = [
    `Action: ${action}`,
    `Language: ${language}`,
    "Return accessible, concise output for a dyslexia-friendly reading app.",
    text
  ].join("\n\n");

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.3
  });

  return { action, result: response.choices[0]?.message.content ?? "" };
}
