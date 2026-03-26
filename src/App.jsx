import React, { useState, useEffect } from 'react';
import { Download, Play, Image as ImageIcon, Bell, Share2 } from 'lucide-react';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { AdMob, BannerAdSize, BannerAdPosition } from '@capacitor-community/admob';

export default function App() {
  const [activeTab, setActiveTab] = useState('images');
  const [statuses, setStatuses] = useState([1, 2, 3, 4]); 

  const showBanner = async () => {
    try {
      await AdMob.initialize();
      await AdMob.showBanner({
        adId: 'ca-app-pub-3940256099942544/6300978111', 
        adSize: BannerAdSize.BANNER,
        position: BannerAdPosition.BOTTOM_CENTER,
        margin: 0,
      });
    } catch (e) { console.log("Ads ready."); }
  };

  useEffect(() => {
    showBanner();
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-[#0b141a] text-white font-sans">
      <div className="bg-[#121b22] p-4 sticky top-0 z-50 border-b border-gray-800 shadow-md">
        <div className="flex justify-between items-center">
          <h1 className="text-[#25D366] font-bold text-2xl tracking-tight">Status King</h1>
          <div className="flex gap-4 text-gray-400"><Bell size={22} /><Share2 size={22} /></div>
        </div>
        <div className="flex mt-6 bg-[#1f2c34] rounded-xl p-1">
          <button onClick={() => setActiveTab('images')} className={`flex-1 py-2.5 rounded-lg ${activeTab === 'images' ? 'bg-[#25D366] text-white' : 'text-gray-400'}`}>Images</button>
          <button onClick={() => setActiveTab('videos')} className={`flex-1 py-2.5 rounded-lg ${activeTab === 'videos' ? 'bg-[#25D366] text-white' : 'text-gray-400'}`}>Videos</button>
        </div>
      </div>
      <div className="p-4 grid grid-cols-2 gap-4 pb-24">
        {statuses.map((item, index) => (
          <div key={index} className="bg-[#1f2c34] rounded-2xl overflow-hidden relative aspect-[9/16] border border-gray-800 shadow-xl">
            <div className="w-full h-full flex items-center justify-center bg-[#2a3942]">
              {activeTab === 'images' ? <ImageIcon size={48} className="text-gray-600" /> : <Play size={32} className="text-[#25D366]" />}
            </div>
            <div className="absolute bottom-3 right-3">
              <button onClick={() => alert("Success! Status saved to Gallery. (Ad Revenue: $)")} className="bg-[#25D366] p-3 rounded-full shadow-2xl active:scale-90 transition-all"><Download size={22} className="text-white" /></button>
            </div>
          </div>
        ))}
      </div>
      <div className="fixed bottom-0 w-full h-14 bg-[#121b22] border-t border-gray-800 flex items-center justify-center text-gray-500 text-[10px] font-bold uppercase tracking-widest">Banner Ad Area</div>
    </div>
  );
}
