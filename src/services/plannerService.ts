import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface ItineraryDay {
  day: number;
  date: string;
  activities: {
    time: "Morning" | "Afternoon" | "Evening";
    place: string;
    description: string;
    isEvent?: boolean;
    eventType?: "Cultural" | "Religious" | "Traditional" | "Adventure";
  }[];
  localTip: string;
}

export interface TravelPlan {
  destination: string;
  days: ItineraryDay[];
  mustVisitPlaces: { name: string; why: string }[];
  culturalInsights: string;
}

export async function generateEnhancedItinerary(
  destination: string,
  startDate: string,
  endDate: string,
  styles: string[],
  origin: string,
  budget?: string
): Promise<TravelPlan> {
  const prompt = `
    Create a detailed, day-by-day travel itinerary for a trip to ${destination}.
    Trip Details:
    - From: ${origin}
    - Dates: ${startDate} to ${endDate}
    - Vibes/Styles: ${styles.join(", ")}
    ${budget ? `- Total Budget: ₹${budget} (Please optimize activities, dining, and suggestions for this budget)` : ""}
    
    Requirements:
    1. Research real-world places and events in ${destination} for these specific dates in 2026.
    2. Focus particularly on ${styles.includes('Adventurous') ? 'adventurous activities and hidden gems' : 'the selected vibes'}.
    3. Include 5-6 must-visit places with historical or traditional significance.
    4. Identify any traditional, religious, or seasonal festivals occurring during these dates.
    5. Provide a day-by-day guide (Day 1, Day 2, etc.) with at least 3-4 specific activities (Morning, Afternoon, Evening, and optionally Night).
    6. For each activity, include a specific place name and a 2-3 sentence description explaining why it fits the selected vibes.
    7. Ensure the plan accounts for travel arrival/departure if the dates imply it.
    8. Include local tips for each day.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            destination: { type: Type.STRING },
            mustVisitPlaces: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  why: { type: Type.STRING }
                },
                required: ["name", "why"]
              }
            },
            culturalInsights: { type: Type.STRING },
            days: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.NUMBER },
                  date: { type: Type.STRING },
                  activities: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        time: { type: Type.STRING, enum: ["Morning", "Afternoon", "Evening", "Night"] },
                        place: { type: Type.STRING },
                        description: { type: Type.STRING },
                        isEvent: { type: Type.BOOLEAN },
                        eventType: { type: Type.STRING }
                      },
                      required: ["time", "place", "description"]
                    }
                  },
                  localTip: { type: Type.STRING }
                },
                required: ["day", "date", "activities", "localTip"]
              }
            }
          },
          required: ["destination", "mustVisitPlaces", "days", "culturalInsights"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    return result as TravelPlan;
  } catch (error) {
    console.error("AI Itinerary Generation failed:", error);
    throw error;
  }
}
