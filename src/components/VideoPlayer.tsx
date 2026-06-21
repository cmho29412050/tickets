import React, { useRef, useState } from 'react';
import { Play, Pause, Download, Share2, Video, Volume2, VolumeX } from 'lucide-react';

export const VideoPlayer: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showCopyMessage, setShowCopyMessage] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleShare = () => {
    const textToCopy = `🚨決戰倒數！🚨
圓夢的關鍵時刻，急需所有的朋友們力挺到底！懇請大家今天「點擊連結」投下致勝一票，並號召身邊親友一起熱血催票，助她們驚天逆轉衝向第一，挺進台東總決賽！

👉 點擊連結・立刻投票 👈
https://event.wonderfulfood.com.tw/vote/489?openExternalBrowser=1
⏳ 投票時間：6/15起至 6/22（一）12:00（每人每天可投一票！）
🏅 作品位置：No.489 第一頁往後算第二個作品
您的每一票，都是對她們熱情追夢最大的肯定。謝謝大家！❤️`;
    
    navigator.clipboard.writeText(textToCopy);
    setShowCopyMessage(true);
    setTimeout(() => setShowCopyMessage(false), 2000);
  };

  return (
    <div className="glass-panel rounded-2xl p-6 md:p-8 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-rose-400">
          <Video size={20} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-100">10 秒搶救宣傳影片</h3>
          <p className="text-xs text-slate-400">熱血拉票，直擊人心的簡潔訴求</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* 影片播放區 */}
        <div className="lg:col-span-3 flex flex-col justify-center">
          <div className="relative group rounded-xl overflow-hidden bg-black border border-slate-800 aspect-video shadow-2xl">
            <video
              ref={videoRef}
              src="/vote_promotion_10s.mp4"
              className="w-full h-full object-contain"
              loop
              playsInline
              onClick={togglePlay}
            />

            {/* 懸浮控制層 */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
              <div className="self-end bg-slate-900/80 px-2 py-1 rounded text-[10px] font-mono text-slate-300">
                10s Campaign Video
              </div>
              <div className="flex items-center justify-between">
                <button
                  onClick={togglePlay}
                  className="p-2.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white transition-colors duration-200"
                >
                  {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                </button>
                <button
                  onClick={toggleMute}
                  className="p-2.5 rounded-full bg-slate-950/80 hover:bg-slate-900 text-slate-300 transition-colors duration-200"
                >
                  {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
              </div>
            </div>

            {/* 未播放時的點擊提示 */}
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 pointer-events-none">
                <div className="p-5 rounded-full bg-rose-600/90 text-white shadow-2xl animate-scale hover:scale-110 transition-transform duration-300 pointer-events-auto cursor-pointer" onClick={togglePlay}>
                  <Play size={28} fill="white" className="ml-1" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 宣傳與指南區 */}
        <div className="lg:col-span-2 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-rose-400">💡 投票小貼士：每天投一票</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              這個投票**每人每天都可以投一票**！這意味著在 6/22 12:00 截止前，我們需要大家每天都來點擊投票。
            </p>
            <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-3.5 space-y-2">
              <span className="text-[10px] font-bold text-slate-400 block tracking-wider uppercase">
                擴散行動三步驟
              </span>
              <ul className="text-xs text-slate-300 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-rose-950 border border-rose-500/40 text-[10px] text-rose-300 flex items-center justify-center shrink-0 mt-0.5">1</span>
                  <span><strong>下載影片檔案</strong>，直接發在 LINE 群組，吸引親友點擊。</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-rose-950 border border-rose-500/40 text-[10px] text-rose-300 flex items-center justify-center shrink-0 mt-0.5">2</span>
                  <span>複製下方**投票推廣文案**，搭配影片發送，指引效果最好。</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-rose-950 border border-rose-500/40 text-[10px] text-rose-300 flex items-center justify-center shrink-0 mt-0.5">3</span>
                  <span>號召好友設定每日鬧鐘，每天中午前投下神聖一票！</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex gap-2.5 pt-2">
            <a
              href="/vote_promotion_10s.mp4"
              download="vote_promotion_10s.mp4"
              className="flex-1 flex items-center justify-center gap-2 text-xs py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-md shadow-rose-900/10"
            >
              <Download size={15} />
              下載宣傳影片
            </a>
            <button
              onClick={handleShare}
              className="flex-1 flex items-center justify-center gap-2 text-xs py-3 px-4 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-95"
            >
              <Share2 size={15} />
              {showCopyMessage ? '文案已複製！' : '複製推廣文案'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
