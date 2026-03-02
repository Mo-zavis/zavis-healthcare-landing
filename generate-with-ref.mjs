import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";
import * as path from "node:path";
import "dotenv/config";

const ASSETS_DIR = path.resolve("assets");
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

/**
 * Generate an image using reference images + text prompt
 */
async function generateWithReferences(refPaths, prompt, filename, options = {}) {
  const { model = "gemini-2.5-flash-image", aspectRatio = "16:9" } = options;

  // Build multimodal content: reference images + text prompt
  const parts = [];

  for (const refPath of refPaths) {
    const absPath = path.resolve(refPath);
    const imageData = fs.readFileSync(absPath);
    const base64 = imageData.toString("base64");
    const mimeType = absPath.endsWith(".jpg") || absPath.endsWith(".jpeg")
      ? "image/jpeg"
      : "image/png";

    parts.push({
      inlineData: { mimeType, data: base64 },
    });
  }

  parts.push({ text: prompt });

  console.log(`Generating with ${refPaths.length} reference image(s)...`);
  console.log(`Model: ${model} | Aspect Ratio: ${aspectRatio}`);
  console.log(`Prompt: ${prompt.substring(0, 120)}...`);

  const response = await ai.models.generateContent({
    model,
    contents: [{ role: "user", parts }],
    config: {
      responseModalities: ["TEXT", "IMAGE"],
      ...(aspectRatio && { aspectRatio }),
    },
  });

  const outputPath = path.join(ASSETS_DIR, `${filename}.png`);

  for (const part of response.candidates[0].content.parts) {
    if (part.text) {
      console.log("AI notes:", part.text);
    } else if (part.inlineData) {
      const buffer = Buffer.from(part.inlineData.data, "base64");
      fs.writeFileSync(outputPath, buffer);
      console.log(`Saved: ${outputPath}`);
      return outputPath;
    }
  }

  throw new Error("No image was returned by the API");
}

// CLI usage: node generate-with-ref.mjs <filename> <aspectRatio> <prompt> <ref1> [ref2] [ref3]...
const args = process.argv.slice(2);
if (args.length >= 4) {
  const [filename, aspectRatio, prompt, ...refs] = args;
  generateWithReferences(refs, prompt, filename, { aspectRatio }).catch((err) => {
    console.error("Error:", err.message);
    process.exit(1);
  });
} else {
  console.error(
    "Usage: node generate-with-ref.mjs <filename> <aspectRatio> <prompt> <ref1> [ref2] ..."
  );
  process.exit(1);
}
