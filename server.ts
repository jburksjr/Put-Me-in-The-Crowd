import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Increase payload limit for base64 image uploads
  app.use(express.json({ limit: '50mb' }));

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.post("/api/generate", async (req, res) => {
    try {
      const { image, prompt } = req.body;
      
      if (!image || !prompt) {
        return res.status(400).json({ error: "Missing image or prompt" });
      }

      // Extract base64 and mime type from data URL
      const matches = image.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.+)$/);
      if (!matches || matches.length !== 3) {
        return res.status(400).json({ error: "Invalid image format" });
      }
      
      const mimeType = matches[1];
      const base64Data = matches[2];

      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: mimeType,
              },
            },
            {
              text: prompt,
            },
          ],
        },
      });

      let generatedBase64 = null;
      let generatedMimeType = null;
      
      // The output response may contain both image and text parts; iterate to find the image part
      if (response.candidates && response.candidates[0] && response.candidates[0].content) {
         for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            generatedBase64 = part.inlineData.data;
            generatedMimeType = part.inlineData.mimeType || 'image/jpeg';
            break;
          }
         }
      }

      if (generatedBase64) {
        const imageUrl = `data:${generatedMimeType};base64,${generatedBase64}`;
        res.json({ success: true, imageUrl });
      } else {
        res.status(500).json({ error: "Failed to generate image from model output." });
      }

    } catch (error) {
      console.error("Error generating image:", error);
      res.status(500).json({ error: "An error occurred while generating the image." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
