import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { GoogleGenerativeAI } from "@google/generative-ai";

const app = express();
app.use(cors());
app.use(bodyParser.json());

const genAI = new GoogleGenerativeAI("YOUR_API_KEY"); // replace with your key

app.post("/api/doctor", async (req, res) => {
  try {
    const { symptoms, weather } = req.body;

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
You are DoctorAI, an AI medical assistant.
Analyze the symptoms and the weather conditions.

Symptoms: ${symptoms}
Weather: ${weather}

Your task:
1. Identify likely medical condition(s)
2. Decide if symptoms are seasonal/weather-related
3. Provide home remedies + precautions
4. Add warning signs when to see a doctor
Format neatly in bullet points.
    `;

    const result = await model.generateContent(prompt);
    const output = result.response.text();

    res.json({ reply: output });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Gemini error" });
  }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
