
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import VideoCreator from './components/VideoCreator';
import VideoGallery from './components/VideoGallery';
import { GeneratedVideo } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('create');
  const [videos, setVideos] = useState<GeneratedVideo[]>([]);
  const [needsApiKey, setNeedsApiKey] = useState(false);

  useEffect(() => {
    // Check for API key presence
    const checkKey = async () => {
      if ((window as any).aistudio) {
        const hasKey = await (window as any).aistudio.hasSelectedApiKey();
        setNeedsApiKey(!hasKey);
      }
    };
    checkKey();
  }, []);

  const handleVideoCreated = (video: GeneratedVideo) => {
    setVideos([video, ...videos]);
    setActiveTab('gallery');
  };

  const openKeySelector = async () => {
    if ((window as any).aistudio) {
      await (window as any).aistudio.openSelectKey();
      setNeedsApiKey(false);
    }
  };

  return (
    <div className="flex h-screen bg-black overflow-hidden font-inter text-white">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
      </div>

      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 relative flex flex-col min-w-0">
        {activeTab === 'create' && <VideoCreator onVideoCreated={handleVideoCreated} />}
        {activeTab === 'gallery' && <VideoGallery videos={videos} />}
        {activeTab === 'settings' && (
          <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
            <h2 className="text-2xl font-bold mb-4">Account Settings</h2>
            <div className="max-w-md w-full glass p-8 rounded-3xl">
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm text-white/50">API Authentication</span>
                <button 
                  onClick={openKeySelector}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold transition-all"
                >
                  Manage Keys
                </button>
              </div>
              <p className="text-xs text-white/30 text-left">
                Cinematix uses Google's latest Veo & Gemini models. Ensure you have a valid API key with Video generation enabled. 
                <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="text-blue-400 ml-1">Learn about billing</a>.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* API Key Modal Overlay */}
      {needsApiKey && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
          <div className="max-w-md glass p-10 rounded-[2.5rem] text-center border-white/10 shadow-2xl">
            <div className="w-20 h-20 bg-gradient-to-tr from-purple-600 to-blue-500 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-purple-500/20">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold mb-4">Access AI Video Studio</h2>
            <p className="text-white/50 mb-8">To start generating ultra-realistic cinematic sequences, please connect your AI API key from a paid GCP project.</p>
            <button
              onClick={openKeySelector}
              className="w-full py-4 bg-white text-black font-bold rounded-2xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-3"
            >
              Select API Key
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </button>
            <p className="mt-6 text-xs text-white/30">
              Required for Sora 2 & Veo 3 rendering engines.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
