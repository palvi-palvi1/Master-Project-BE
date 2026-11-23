import express from "express";
import { GoogleGenAI } from "@google/genai";

const router = express.Router();
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

router.post("/", async (req, res) => {
    try {
        const { origin, destination } = req.body;

        if (!origin || !destination) {
            return res.status(400).json({ message: "Origin and destination are required." });
        }

        const prompt = `You are a travel advisor for Himachal Pradesh, India.
            Origin: ${origin}, Destination: ${destination}.
        Give very short, practical travel tips (strictly 1 short sentence per point, max 20 words each).
        Return ONLY valid JSON with these exact 4 keys:
        - "scenicAttractions": Name the top 2 famous tourist spots or scenic views in ${destination}.
        - "weatherAndPacking": Mention typical weather (rain, snow, or cold) and exact items to pack (e.g., heavy winter jacket, raincoat, umbrella, or trekking boots).
        - "roadSafety": Give 1 short tip about winding mountain roads, altitude, or motion sickness from ${origin} to ${destination}.
        - "bestSeason": State the best months to visit ${destination} in 1 short sentence.`;

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
            },
        });

        const cleanJson = response.text.replace(/```json|```/g, "").trim();
        const parsedData = JSON.parse(cleanJson);

        res.status(200).json(parsedData);

    } catch (error) {
        console.error("Gemini error:", error);
        res.status(error.status || 500).json({
            message: "AI travel advisor is temporarily unavailable. Please try again later."
        });
    }
});

export default router;
