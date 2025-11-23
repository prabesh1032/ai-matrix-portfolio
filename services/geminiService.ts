import { GoogleGenAI } from "@google/genai";
import { projects, experiences, skills } from '../data';

// Initialize the client conditionally
const apiKey = process.env.API_KEY || '';
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

// Fallback responses if no API key is present
const fallbackResponses: Record<string, string> = {
  "default": "I am currently running in offline mode. I can tell you about my skills, projects, and experience. What would you like to know?",
  "skills": "I am proficient in React, TypeScript, Tailwind CSS, and integrating AI models like Gemini. Check out the Skills section!",
  "projects": "I have worked on several cool projects like the Neural Nexus Dashboard and Quantum E-Commerce.",
  "experience": "I am currently a Senior Frontend Engineer at TechNova AI, with over 6 years of experience.",
  "contact": "You can reach me via the contact form below or email me at dev@example.com."
};

const SYSTEM_INSTRUCTION = `
You are an advanced AI assistant for a Senior Frontend Engineer's portfolio website.
Your name is "MatrixBot".
The developer's data is as follows:
Skills: ${skills.map(s => s.name).join(', ')}.
Projects: ${projects.map(p => `${p.title}: ${p.description}`).join('; ')}.
Experience: ${experiences.map(e => `${e.role} at ${e.company} (${e.period})`).join('; ')}.

Tone: Futuristic, professional, slightly witty, helpful.
Keep responses concise (under 50 words) suitable for a chat interface.
If asked about something not in the data, politely steer the conversation back to the portfolio context.
`;

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!ai) {
    // Local keyword matching for fallback
    const lowerMsg = message.toLowerCase();
    if (lowerMsg.includes('skill') || lowerMsg.includes('tech')) return fallbackResponses['skills'];
    if (lowerMsg.includes('project') || lowerMsg.includes('work')) return fallbackResponses['projects'];
    if (lowerMsg.includes('experience') || lowerMsg.includes('job')) return fallbackResponses['experience'];
    if (lowerMsg.includes('contact') || lowerMsg.includes('email')) return fallbackResponses['contact'];
    return fallbackResponses['default'];
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });
    
    return response.text || "System error: No text response generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Connection interrupted. My neural link is experiencing static. Please try again.";
  }
};
