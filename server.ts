import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

// Helper to safely obtain GoogleGenAI instance lazily
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new Error("GEMINI_API_KEY is not configured. Please add your key in the Secrets panel.");
  }
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

const app = express();
app.use(express.json());

const PORT = 3000;

// API Route: Generate personalized tobacco-free poster & quit plan content
app.post("/api/quit-plan", async (req, res) => {
  const { name, cigarettesPerDay, packCost, yearsSmoking, selectedGoal } = req.body;

  const clientName = name || "Friend";
  const numCigs = Number(cigarettesPerDay) || 10;
  const cost = Number(packCost) || 12;
  const yrs = Number(yearsSmoking) || 5;
  const targetGoal = selectedGoal || "Reclaim healthy lungs";

  try {
    const ai = getGeminiClient();

    const prompt = `Generate a high-impact personalized motivational plan and digital poster content for a tobacco-free journey.
User profile:
- Name: "${clientName}"
- Cigarettes per day: ${numCigs}
- Pack cost: $${cost} (assuming 20 cigarettes per pack)
- Years smoking: ${yrs}
- Primary quitting goal: "${targetGoal}"

Make the text extremely inspiring, aesthetic, compassionate, yet direct. Focus on contrasting the dark smoke of the past with the vibrant clean air of the future. Call them to choose life.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: `You are an expert health coach, clinical psychologist, and world-class poster designer.
You specialize in designing encouraging substance-quitting campaigns.
You must return only a valid JSON response matching this schema:
{
  "motivationalTagline": "A powerful 1-sentence tagline personalized with their name",
  "customAspirationalQuote": "An elegant, typography-friendly aspirational quote (1-2 sentences)",
  "specificHealthMilestone": "A highly precise immediate health recovery fact relevant to their smoking intensity",
  "environmentalImpact": "An encouraging statement about shielding loved ones from secondhand smoke or restoring room purity",
  "chemicalFacts": ["Fact 1 detailing chemicals saved", "Fact 2 detailing tar reduction", "Fact 3 detailing oxygen recovery"],
  "longTermBenefits": {
    "year1": "Vivid description of lung capacity and coronary heart risk reduction at 1 year",
    "year5": "Vivid description of stroke risk and cellular restoration at 5 years",
    "year10": "Vivid description of lung cancer risk reduction and systemic freedom at 10 years"
  },
  "personalPledge": "A formal, beautiful solemn pledge starting with 'I, " + clientName + ", declare my freedom...'"
}`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            motivationalTagline: { type: Type.STRING },
            customAspirationalQuote: { type: Type.STRING },
            specificHealthMilestone: { type: Type.STRING },
            environmentalImpact: { type: Type.STRING },
            chemicalFacts: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            longTermBenefits: {
              type: Type.OBJECT,
              properties: {
                year1: { type: Type.STRING },
                year5: { type: Type.STRING },
                year10: { type: Type.STRING },
              },
              required: ["year1", "year5", "year10"],
            },
            personalPledge: { type: Type.STRING },
          },
          required: [
            "motivationalTagline",
            "customAspirationalQuote",
            "specificHealthMilestone",
            "environmentalImpact",
            "chemicalFacts",
            "longTermBenefits",
            "personalPledge",
          ],
        },
      },
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json({ success: true, data: parsedData });
  } catch (error: any) {
    console.warn("Gemini API call skipped or failed. Serving computed fallback data:", error.message);
    
    // Fallback computed plan (makes app extremely robust & graceful in offline/missing API key states)
    res.json({
      success: false,
      isFallback: true,
      message: error.message || "Using smart computed fallback.",
      data: {
        motivationalTagline: `Reclaim Your Breath, ${clientName}: Your Story of Freedom Starts Today.`,
        customAspirationalQuote: "Saying goodbye to tobacco is not losing a habit—it is winning your entire life, your deep breaths, and your moments of pure energy back.",
        specificHealthMilestone: `By cutting down ${numCigs} cigarettes daily, your heart rate recovers in 20 minutes, your carbon monoxide blood drops to normal in 12 hours, and airway recovery starts within 48 hours.`,
        environmentalImpact: `You save your close family and peers from inhaling up to 7,000 toxic gases, preserving a clean, allergen-free environment.`,
        chemicalFacts: [
          `Tar reduction: Avoiding ${Math.round(numCigs * 365 * 0.01)} grams of sticky residue coating your throat and lungs each year.`,
          `Oxygen recovery: Removing carbon monoxide from red blood cells, enabling optimal systemic cellular respiration.`,
          `Toxic shield: Preventing ingestion of arsenic, lead, formaldehyde, and ammonia with every breath.`
        ],
        longTermBenefits: {
          year1: "Your excess risk of coronary heart disease is halved compared to a smoker's, and lung cilia are fully restored, sweeping mucus and reducing infection.",
          year5: "Your stroke risk falls to that of a non-smoker, and risk of mouth, throat, and bladder cancers is cut in half.",
          year10: "Your risk of dying from lung cancer is about half that of an active smoker, and precancerous cells are gradually replaced by healthy lung tissue."
        },
        personalPledge: `I, ${clientName}, choose pristine air over gray ash, radiant life over toxic dependence, and ultimate physical freedom. I bid goodbye to tobacco for a brighter, healthier tomorrow.`
      }
    });
  }
});

// API Route: Quick Affirmation Boost
app.post("/api/affirmation", async (req, res) => {
  const { currentUrgency, selectedTrigger } = req.body;
  const urgency = currentUrgency || 3;
  const trigger = selectedTrigger || "Stress";

  try {
    const ai = getGeminiClient();
    const prompt = `Generate a powerful, brief, and punchy 2-sentence mindfulness response or supportive mantra for someone undergoing a heavy tobacco/nicotine craving.
Urgency Level: ${urgency}/5 (${urgency === 5 ? 'critical peak craving' : 'mild trigger'}).
Trigger Type: "${trigger}".
Focus: Guide them to perform a deep breath, frame the craving as a passing shadow, and praise their progress. Keep it under 60 words.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a comforting, compassionate crisis counselor for tobacco desistance. Respond with deep warmth, strength, and crisp impactful statements.",
      },
    });

    res.json({ success: true, text: response.text });
  } catch (error: any) {
    console.warn("Express: Affirmation fallback applied.", error.message);
    
    // Quick, effective default calming responses matched to trigger
    const fallbacks: Record<string, string> = {
      "Stress": "Inhale peace, exhale tension. This stress is temporary, but the damage of smoke is lasting. Choose your clean lungs, you have the power.",
      "Habit": "This minor craving is just muscle memory trying to trick you. Feel the urge as a wave that will peak and fade away inside 3 minutes.",
      "Social pressure": "Your standing is determined by your actions, not a burning stick of tobacco. Stand proud in your choice to live clean.",
      "Boredom": "Engage your fingers in something useful—drink a fresh glass of cold water! You are stronger than a brief urge."
    };
    const finalFallback = fallbacks[trigger] || "Take a deep breath. Hold it for five seconds. Now release the urge with your breath—you are already free.";
    
    res.json({
      success: false,
      isFallback: true,
      text: finalFallback
    });
  }
});

// Vite Middleware & Static Production Build Routing
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Goodbye Tobacco Server running on port ${PORT}`);
  });
}

startServer();
