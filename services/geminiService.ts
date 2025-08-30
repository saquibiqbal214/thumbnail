
import { GoogleGenAI } from "@google/genai";
import type { ThumbnailOptions } from '../types';

// IMPORTANT: Set your API_KEY in the environment variables
const apiKey = process.env.API_KEY;
if (!apiKey) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey });

export const generateThumbnail = async (options: ThumbnailOptions): Promise<string> => {
    const { topic, text, style } = options;

    const prompt = `Create a visually stunning, high-resolution, and click-worthy YouTube thumbnail for a video about "${topic}".
The thumbnail MUST prominently feature the exact text "${text}" in a large, bold, and modern font that is easy to read.
The overall style should be "${style}".
Key elements to include:
- Eye-catching composition with a clear focal point.
- Vibrant and high-contrast colors to grab attention.
- No clutter, maintain a clean and professional look.
- Aspect ratio should be 16:9, standard for YouTube thumbnails.`;

    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/png',
                aspectRatio: '16:9',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes = response.generatedImages[0].image.imageBytes;
            return base64ImageBytes;
        } else {
            throw new Error("No image was generated. The response may have been blocked due to safety policies.");
        }
    } catch (error) {
        console.error("Error generating thumbnail:", error);
        // It's better to throw a more user-friendly error message.
        throw new Error("Failed to generate thumbnail. The request may have been blocked or an API error occurred. Check the console for details.");
    }
};
