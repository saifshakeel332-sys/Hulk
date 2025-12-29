
import { GoogleGenAI } from "@google/genai";
import { VideoConfig } from "../types";

export class VideoService {
  private static async checkApiKey() {
    if (typeof window !== 'undefined' && (window as any).aistudio) {
      const hasKey = await (window as any).aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await (window as any).aistudio.openSelectKey();
        // Race condition: wait briefly or just return and let the next call fail if they didn't pick
      }
    }
  }

  static async generateVideo(config: VideoConfig, onProgress?: (msg: string) => void) {
    await this.checkApiKey();
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Mapping Sora 2 (Simulated) to high-quality Veo for actual generation
    const actualModel = config.model === 'sora-2-simulated' 
      ? 'veo-3.1-generate-preview' 
      : config.model;

    try {
      onProgress?.("Initializing cinematic engine...");
      
      const videoOptions: any = {
        model: actualModel,
        prompt: config.prompt,
        config: {
          numberOfVideos: 1,
          resolution: config.resolution,
          aspectRatio: config.aspectRatio,
        },
      };

      if (config.image) {
        videoOptions.image = {
          imageBytes: config.image.split(',')[1],
          mimeType: 'image/png'
        };
      }

      if (config.lastFrame) {
        videoOptions.config.lastFrame = {
          imageBytes: config.lastFrame.split(',')[1],
          mimeType: 'image/png'
        };
      }

      let operation = await ai.models.generateVideos(videoOptions);

      const progressMessages = [
        "Synthesizing high-fidelity frames...",
        "Enhancing dynamic motion vectors...",
        "Refining texture consistency...",
        "Color grading cinematic highlights...",
        "Rendering final 4K sequences..."
      ];
      let msgIndex = 0;

      while (!operation.done) {
        onProgress?.(progressMessages[msgIndex % progressMessages.length]);
        msgIndex++;
        await new Promise(resolve => setTimeout(resolve, 5000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (!downloadLink) throw new Error("No video URI generated");

      const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
      const blob = await response.blob();
      return URL.createObjectURL(blob);
    } catch (error: any) {
      if (error.message?.includes("Requested entity was not found")) {
        await (window as any).aistudio.openSelectKey();
      }
      throw error;
    }
  }
}
