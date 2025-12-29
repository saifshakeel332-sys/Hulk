
import React, { useState } from 'react';
import { VideoConfig, VideoModel, AspectRatio, Resolution, GeneratedVideo } from '../types';
import { VideoService } from '../services/geminiService';

interface VideoCreatorProps {
  onVideoCreated: (video: GeneratedVideo) => void;
}

const VideoCreator: React.FC<VideoCreatorProps> = ({ onVideoCreated }) => {
  const [prompt, setPrompt] = useState('');
  const [model, setModel] = useState<VideoModel>('veo-3.1-fast-generate-preview');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [resolution, setResolution] = useState<Resolution>('1080p');
  const [isGenerating, setIsGenerating] = useState(false);
  const [progressMsg, setProgressMsg] = useState('');
  const [startImage, setStartImage] = useState<string | null>(null);
  const [endImage, setEndImage] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'start' | 'end') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (type === 'start') setStartImage(reader.result as string);
        else setEndImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const generate = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    try {
      const config: VideoConfig = {
        prompt,
        model,
        aspectRatio,
        resolution,
        image: startImage || undefined,
        lastFrame: endImage || undefined,
      };

      const url = await VideoService.generateVideo(config, (msg) => setProgressMsg(msg));
      
      onVideoCreated({
        id: Math.random().toString(36).substr(2, 9),
        url,
        prompt,
        model,
        timestamp: Date.now(),
        status: 'completed'
      });
      setPrompt('');
      setStartImage(null);
      setEndImage(null);
    } catch (err) {
      console.error(err);
      alert("Generation failed. Please check your API key and connection.");
    } finally {
      setIsGenerating(false);
      setProgressMsg('');
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-10 pb-32">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10">
          <h1 className="text-3xl font-bold mb-2">Create New Sequence</h1>
          <p className="text-white/50">Transform your ideas into hyper-realistic cinematic experiences.</p>
        </header>

        <div className="space-y-8">
          {/* Prompt Area */}
          <section className="glass p-6 rounded-3xl relative">
            <label className="block text-sm font-semibold text-white/40 mb-3 uppercase tracking-widest">Text Prompt</label>
            <textarea
              className="w-full h-40 bg-transparent border-none text-xl resize-none focus:ring-0 placeholder:text-white/10"
              placeholder="Describe your scene in detail... e.g., A futuristic cyberpunk street market at night, rain glistening on neon signs, cinematic camera pan."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={isGenerating}
            />
            <div className="absolute bottom-6 right-6 flex items-center gap-3">
               <span className="text-xs text-white/20">{prompt.length}/2000</span>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* References */}
            <section className="space-y-4">
               <h3 className="text-sm font-semibold text-white/40 uppercase tracking-widest">Image References</h3>
               <div className="grid grid-cols-2 gap-4">
                  <div className="aspect-video glass rounded-2xl flex flex-col items-center justify-center relative overflow-hidden group border-dashed border-2 border-white/5">
                    {startImage ? (
                       <>
                        <img src={startImage} className="w-full h-full object-cover" />
                        <button onClick={() => setStartImage(null)} className="absolute top-2 right-2 bg-black/50 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                       </>
                    ) : (
                      <label className="cursor-pointer flex flex-col items-center">
                        <svg className="w-8 h-8 text-white/20 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M16 8l-4-4m0 0l-4 4m4-4v12" /></svg>
                        <span className="text-xs text-white/30">Start Frame</span>
                        <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'start')} />
                      </label>
                    )}
                  </div>
                  <div className="aspect-video glass rounded-2xl flex flex-col items-center justify-center relative overflow-hidden group border-dashed border-2 border-white/5">
                  {endImage ? (
                       <>
                        <img src={endImage} className="w-full h-full object-cover" />
                        <button onClick={() => setEndImage(null)} className="absolute top-2 right-2 bg-black/50 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                       </>
                    ) : (
                      <label className="cursor-pointer flex flex-col items-center">
                        <svg className="w-8 h-8 text-white/20 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M16 8l-4-4m0 0l-4 4m4-4v12" /></svg>
                        <span className="text-xs text-white/30">End Frame</span>
                        <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'end')} />
                      </label>
                    )}
                  </div>
               </div>
            </section>

            {/* Config */}
            <section className="space-y-4">
              <h3 className="text-sm font-semibold text-white/40 uppercase tracking-widest">Model Settings</h3>
              <div className="space-y-4">
                <div>
                   <label className="text-xs text-white/30 block mb-2">Primary AI Engine</label>
                   <div className="grid grid-cols-2 gap-2">
                      <button 
                        onClick={() => setModel('sora-2-simulated')}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all border ${model === 'sora-2-simulated' ? 'bg-purple-600 border-purple-400' : 'bg-white/5 border-white/5 text-white/50'}`}
                      >
                        Sora 2 (Realistic)
                      </button>
                      <button 
                        onClick={() => setModel('veo-3.1-fast-generate-preview')}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all border ${model === 'veo-3.1-fast-generate-preview' ? 'bg-blue-600 border-blue-400' : 'bg-white/5 border-white/5 text-white/50'}`}
                      >
                        Veo 3 (Dynamic)
                      </button>
                   </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="text-xs text-white/30 block mb-2">Aspect Ratio</label>
                    <select 
                      value={aspectRatio}
                      onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
                      className="w-full bg-white/5 border border-white/5 rounded-xl py-2 px-3 text-sm focus:outline-none"
                    >
                      <option value="16:9" className="bg-zinc-900">Landscape (16:9)</option>
                      <option value="9:16" className="bg-zinc-900">Portrait (9:16)</option>
                    </select>
                  </div>
                  <div className="flex-1">
                    <label className="text-xs text-white/30 block mb-2">Resolution</label>
                    <select 
                      value={resolution}
                      onChange={(e) => setResolution(e.target.value as Resolution)}
                      className="w-full bg-white/5 border border-white/5 rounded-xl py-2 px-3 text-sm focus:outline-none"
                    >
                      <option value="720p" className="bg-zinc-900">HD (720p)</option>
                      <option value="1080p" className="bg-zinc-900">4K Enhanced (1080p)</option>
                    </select>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Generation Bar - Sticky */}
      <div className="fixed bottom-0 left-0 right-0 md:left-20 lg:left-64 p-6 pointer-events-none">
        <div className="max-w-4xl mx-auto pointer-events-auto">
          {isGenerating ? (
            <div className="w-full glass p-6 rounded-2xl flex items-center justify-between animate-pulse">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-purple-500 animate-ping" />
                <span className="text-sm font-medium">{progressMsg || 'Preparing engine...'}</span>
              </div>
              <div className="text-xs text-white/30">Estimated: 3-5 mins</div>
            </div>
          ) : (
            <button
              onClick={generate}
              disabled={!prompt}
              className={`w-full py-4 rounded-2xl font-bold text-lg shadow-2xl transition-all flex items-center justify-center gap-3 ${
                !prompt ? 'bg-white/5 text-white/20 cursor-not-allowed' : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-purple-500/20'
              }`}
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
              Render Cinematic Sequence
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoCreator;
