import React, { useState } from 'react';
import { Download, Play, Image as ImageIcon, Bell, Share2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('images');

  // These are just "fake" placeholders so you can see how it looks!
  const dummyData = [1, 2, 3, 4, 5, 6];

  return (
    <div className="min-h-screen bg-[#0b141a] text-white font-sans">
      
      {/* Header */}
      <div className="bg-[#121b22] p-4 sticky top-0 z-50 shadow-md border-b border-gray-800">
        <div className="flex justify-between items-center">
          <h1 className="text-[#25D366] font-bold text-2xl tracking-tight">Status King</h1>
          <div className="flex gap-4">
            <Bell className="text-gray-400 hover:text-[#25D366] cursor-pointer" size={22} />
            <Share2 className="text-gray-400 hover:text-[#25D366] cursor-pointer" size={22} />
          </div>
        </div>
        
        {/* Navigation Tabs */}
        <div className="flex mt-6 bg-[#1f2c34] rounded-xl p-1">
          <button 
            onClick={() => setActiveTab('images')}
            className={`flex-1 py-2.5 text-center font-semibold rounded-lg transition-all duration-300 ${activeTab === 'images' ? 'bg-[#25D366] text-white shadow-lg' : 'text-gray-400'}`}
          >
            Images
          </button>
          <button 
            onClick={() => setActiveTab('videos')}
            className={`flex-1 py-2.5 text-center font-semibold rounded-lg transition-all duration-300 ${activeTab === 'videos' ? 'bg-[#25D366] text-white shadow-lg' : 'text-gray-400'}`}
          >
            Videos
          </button>
        </div>
      </div>

      {/* Media Grid */}
      <div className="p-4 grid grid-cols-2 gap-4 pb-24">
        {dummyData.map((item) => (
          <div key={item} className="bg-[#1f2c34] rounded-2xl overflow-hidden relative border border-gray-800 group shadow-xl">
            {/* Media Placeholder */}
            <div className="aspect-[9/16] bg-[#2a3942] flex items-center justify-center">
              {activeTab === 'images' ? (
                <ImageIcon size={48} className="text-gray-600 group-hover:scale-110 transition-transform" />
              ) : (
                <div className="bg-[#25D366] p-4 rounded-full shadow-xl">
                  <Play size={32} className="text-white fill-current ml-1" />
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="absolute bottom-3 right-3 flex flex-col gap-2">
              <button className="bg-[#25D366] p-3 rounded-full shadow-2xl hover:bg-[#1da851] active:scale-95 transition-all">
                <Download size={22} className="text-white" />
              </button>
            </div>
            
            {/* Status Info Overlay */}
            <div className="absolute top-0 left-0 w-full p-3 bg-gradient-to-b from-black/50 to-transparent">
              <span className="text-[10px] font-medium text-gray-200">2h ago</span>
            </div>
          </div>
        ))}
      </div>

      {/* Ad Space (Sticky Bottom) */}
      <div className="fixed bottom-0 left-0 w-full bg-[#121b22] border-t border-gray-800 p-2 shadow-[0_-10px_20px_rgba(0,0,0,0.5)]">
        <div className="bg-[#1f2c34] h-14 rounded-lg flex items-center justify-center border border-dashed border-gray-700">
          <p className="text-gray-500 text-[10px] uppercase tracking-[0.2em] font-bold">Google AdMob Banner Space</p>
        </div>
      </div>

    </div>
  );
}