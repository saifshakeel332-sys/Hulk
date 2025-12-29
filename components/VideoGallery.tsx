
import React from 'react';
import { GeneratedVideo } from '../types';

interface VideoGalleryProps {
  videos: GeneratedVideo[];
}

const VideoGallery: React.FC<VideoGalleryProps> = ({ videos }) => {
  if (videos.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center p-10">
        <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
          <svg className="w-10 h-10 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </div>
        <h2 className="text-xl font-bold mb-2">No videos yet</h2>
        <p className="text-white/40 max-w-xs">Start creating your first AI generated sequence to see it here.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-10">
      <h2 className="text-2xl font-bold mb-8">Generated Library</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video) => (
          <div key={video.id} className="glass rounded-3xl overflow-hidden group">
            <div className="aspect-video relative overflow-hidden bg-black">
              <video
                src={video.url}
                className="w-full h-full object-cover"
                controls
                muted
              />
            </div>
            <div className="p-5">
              <p className="text-sm line-clamp-2 text-white/80 font-medium mb-4">"{video.prompt}"</p>
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-widest text-white/30 bg-white/5 px-2 py-1 rounded">
                  {video.model.includes('sora') ? 'SORA 2' : 'VEO 3'}
                </span>
                <span className="text-[10px] text-white/20">
                  {new Date(video.timestamp).toLocaleDateString()}
                </span>
              </div>
              <div className="mt-4 flex gap-2">
                <a 
                  href={video.url} 
                  download={`cinematix-${video.id}.mp4`}
                  className="flex-1 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-center transition-colors"
                >
                  Download
                </a>
                <button className="px-3 rounded-lg bg-white/5 hover:bg-white/10 text-xs">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoGallery;
