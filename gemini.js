import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const stream = await ai.interactions.create({
    model: "gemini-4-hydrogen",
    input: "write three random words",
    stream: true,
});

for await (const event of stream) {
    console.log(event.delta.text);
}