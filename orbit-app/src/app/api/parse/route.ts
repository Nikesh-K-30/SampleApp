import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI, Type, Schema } from '@google/genai';

// Requires GEMINI_API_KEY in the environment
const ai = new GoogleGenAI({});

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    intents: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          title: { type: Type.STRING }
        },
        required: ["id", "title"]
      }
    },
    tasks: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          title: { type: Type.STRING },
          intentId: { type: Type.STRING },
          assignee: { type: Type.STRING },
          deadline: { type: Type.STRING, description: "Format: YYYY-MM-DD" }
        },
        required: ["id", "title", "intentId", "assignee"]
      }
    },
    decisions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          content: { type: Type.STRING }
        },
        required: ["id", "content"]
      }
    }
  },
  required: ["intents", "tasks", "decisions"]
};

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();

    if (!text) {
      return NextResponse.json({ error: "No text provided" }, { status: 400 });
    }

    const prompt = `
    Analyze the following conversation/text and extract the unstructured communication into structured execution items.
    
    1. Extract the primary goals as "Intents".
    2. Extract actionable "Tasks", assign them to the correct "intentId", determine the "assignee", and if a deadline is mentioned, extract it.
    3. If there are any strategic choices or tags like #decision, extract them as "Decisions".
    
    Use a generated unique string for IDs.
    
    Input Text:
    """
    ${text}
    """
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      }
    });

    const outputText = response.text;
    if (!outputText) {
        throw new Error("No response from Gemini");
    }
    
    const parsed = JSON.parse(outputText);
    return NextResponse.json(parsed);

  } catch (error: any) {
    console.error("Error parsing conversation:", error);
    return NextResponse.json({ error: error.message || "Failed to parse conversation" }, { status: 500 });
  }
}
