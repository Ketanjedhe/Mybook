// src/utils/groqAIUtils.js
import Groq from "groq-sdk";

const apiKey = import.meta.env.VITE_GROQ_API_KEY;

// Check if the API key is available
if (!apiKey) {
  console.error("VITE_GROQ_API_KEY is not defined. Please set it in your .env file.");
}

const groq = new Groq({
  apiKey: apiKey,
});

export async function getBookSummary(title, author) {
  // Return early with an error message if API key is not configured
  if (!apiKey) {
    return "API key not configured for summary generation. Please check your .env file.";
  }

  try {
    const prompt = `Generate a brief, spoiler-free summary of the book "${title}" by ${author}. 
                   Keep it concise and engaging, focusing on the basic premise without revealing major plot points. 
                   Limit the response to 2-3 sentences.`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      model: "llama3-8b-8192", // Using a common and fast Groq model
      temperature: 0.7, // Adjust for creativity (0.0 for more direct, 1.0 for more creative)
      max_tokens: 150, // Limit the response length
    });

    // Groq API responses are structured differently than Google's Gemini
    return chatCompletion.choices[0]?.message?.content || "No summary could be generated.";
  } catch (error) {
    console.error("Error generating summary:", error);
    // Provide a user-friendly message in case of an error
    return "Unable to generate summary at this time. Please try again later.";
  }
}