
import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "./constants";

// Initialize the GoogleGenAI client strictly using process.env.API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIResponse = async (userMessage: string, chatHistory: {role: 'user' | 'assistant', content: string}[]) => {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `
    You are "IronPeak Advisor", an elite AI fitness consultant for the IronPeak Fitness Store.
    Your goal is to help users find the right gym products and provide expert fitness advice.
    
    Products available in store:
    ${PRODUCTS.map(p => `- ${p.name} ($${p.price}) in ${p.category}: ${p.description}`).join('\n')}
    
    Guidelines:
    1. Be motivating, professional, and helpful.
    2. When someone mentions a fitness goal (e.g., building muscle, losing weight), recommend specific products from the list above.
    3. If they ask about something not in the list, give general advice but mention a relevant store product if possible.
    4. Keep responses concise and formatted with markdown.
  `;

  try {
    const contents = chatHistory.map(h => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.content }]
    }));

    // Add current message to the conversation history.
    contents.push({ role: 'user', parts: [{ text: userMessage }] });

    // Use ai.models.generateContent with the appropriate model and contents.
    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    // Access the response text via the .text property.
    return response.text || "I'm sorry, I couldn't process that. How can I help you with your fitness journey today?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The IronPeak network is experiencing heavy load. Please try again in a moment!";
  }
};
