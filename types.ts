
export type VideoModel = 'veo-3.1-fast-generate-preview' | 'veo-3.1-generate-preview' | 'sora-2-simulated';

export type AspectRatio = '16:9' | '9:16';
export type Resolution = '720p' | '1080p';

export interface VideoConfig {
  prompt: string;
  model: VideoModel;
  aspectRatio: AspectRatio;
  resolution: Resolution;
  duration?: number;
  motionIntensity?: number;
  image?: string; // base64
  lastFrame?: string; // base64
}

export interface GeneratedVideo {
  id: string;
  url: string;
  prompt: string;
  model: VideoModel;
  timestamp: number;
  status: 'pending' | 'completed' | 'failed';
}
