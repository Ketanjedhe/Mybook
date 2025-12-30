// src/utils/generativeAIUtils.js
import { GoogleGenerativeAI } from "@google/generative-ai";

// Ensure VITE_GOOGLE_API_KEY is defined in your .env file
// For example: VITE_GOOGLE_API_KEY=YOUR_GEMINI_API_KEY
const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;

// Check if the API key is available
if (!apiKey) {
  console.error("VITE_GOOGLE_API_KEY is not defined. Please set it in your .env file.");
}

const genAI = new GoogleGenerativeAI(apiKey);

export async function getBookSummary(title, author) {
  // Return early with an error message if API key is not configured
  if (!apiKey) {
    return "API key not configured for summary generation. Please check your .env file.";
  }

  try {
    // --- CHANGE IS HERE: Use "gemini-pro" model ---
    const model = genAI.getGenerativeModel({ model: "gemini-pro" }); 
    
    const prompt = `Generate a brief, spoiler-free summary of the book "${title}" by ${author}. 
                   Keep it concise and engaging, focusing on the basic premise without revealing major plot points. 
                   Limit the response to 2-3 sentences.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Error generating summary:", error);
    // Provide a user-friendly message in case of an error
    return "Unable to generate summary at this time. Please try again later.";
  }
}