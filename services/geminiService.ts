import { GoogleGenAI, FunctionDeclaration, Type, Chat } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

// Define the tool for updating chart configuration
const updateChartConfigTool: FunctionDeclaration = {
  name: "updateChartConfig",
  description: "Updates the chart visualization settings based on the data and user request.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      type: {
        type: Type.STRING,
        enum: ["bar", "line", "area", "scatter", "pie", "radar", "treemap", "funnel", "composed", "radial_bar"],
        description: "The type of chart to render.",
      },
      xAxisKey: {
        type: Type.STRING,
        description: "The key from the data object to use for the X-axis (categories/time).",
      },
      yAxisKeysLeft: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "Array of keys from the data object for the primary (left) Y-axis.",
      },
       yAxisKeysRight: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "Array of keys from the data object for the secondary (right) Y-axis.",
      },
      title: {
        type: Type.STRING,
        description: "A descriptive title for the chart.",
      },
      description: {
        type: Type.STRING,
        description: "A short description or insight about the chart.",
      },
      colors: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "Array of hex color codes for the data series.",
      },
      suggestedChartTypes: {
        type: Type.ARRAY,
        items: { type: Type.STRING, enum: ["bar", "line", "area", "scatter", "pie", "radar", "treemap", "funnel", "composed", "radial_bar"] },
        description: "An array of other relevant chart types for the user to switch between."
      },
      xAxisLabel: {
        type: Type.STRING,
        description: "A descriptive label for the X-axis.",
      },
      yAxisLabelLeft: {
        type: Type.STRING,
        description: "A descriptive label for the primary (left) Y-axis.",
      },
      yAxisLabelRight: {
        type: Type.STRING,
        description: "A descriptive label for the secondary (right) Y-axis.",
      },
    },
    required: ["type", "xAxisKey", "yAxisKeysLeft", "title"],
  },
};

const updateDataTool: FunctionDeclaration = {
  name: "updateData",
  description: "Updates the dataset in the application editor with new data.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      data: {
        type: Type.ARRAY,
        items: { type: Type.OBJECT },
        description: "The new dataset as an array of objects.",
      },
    },
    required: ["data"],
  },
};

let chatSession: Chat | null = null;
let genAI: GoogleGenAI | null = null;

export const initializeChat = (): Chat => {
  if (!process.env.API_KEY) {
    console.error("API_KEY is missing");
    throw new Error("API Key missing");
  }

  genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });

  chatSession = genAI.chats.create({
    model: "gemini-3-flash-preview",
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      tools: [
        { 
          functionDeclarations: [updateChartConfigTool, updateDataTool],
          googleSearch: {}
        }
      ],
    },
  });

  return chatSession;
};

export const sendMessageToGemini = async (
  message: string, 
  dataContext?: string
) => {
  if (!chatSession) {
    initializeChat();
  }

  if (!chatSession) throw new Error("Chat session not initialized");

  const fullMessage = dataContext 
    ? `Context Data (Sample): ${dataContext}\n\nUser Request: ${message}`
    : message;

  try {
    const response = await chatSession.sendMessage({ message: fullMessage });
    return response;
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    throw error;
  }
};

export const sendToolResponseToGemini = async (
  functionResponses: any[]
) => {
  if (!chatSession) throw new Error("Chat session not initialized");
  
  try {
      const toolResponseParts = functionResponses.map(fr => ({
        functionResponse: {
          name: fr.name,
          response: fr.response,
        },
      }));
      // Send the tool responses back to the model, wrapped in the SendMessageRequest object.
      return await chatSession.sendMessage({ message: toolResponseParts });
  } catch (error) {
    console.error("Error sending tool response:", error);
    throw error;
  }
};