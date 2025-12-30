// src/utils/groqAIUtils.js
import Groq from "groq-sdk";

const apiKey = import.meta.env.VITE_GROQ_API_KEY;

const groq = new Groq({
  apiKey: apiKey || '',
  dangerouslyAllowBrowser: true
});

export async function getBookSummary(title, author) {
  if (!apiKey) {
    throw new Error("API key not configured");
  }

  try {
    const prompt = `Generate a concise 2-3 sentence summary of the book "${title}" by ${author}. Focus on the main premise without spoilers.`;
    
    const chatCompletion = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "mixtral-8x7b-32768",
      temperature: 0.7,
      max_tokens: 200,
      top_p: 1,
    });

    return chatCompletion.choices[0]?.message?.content || "No summary available.";
  } catch (error) {
    console.error("GROQ API Error:", error);
    throw new Error("Failed to generate summary");
  }
}