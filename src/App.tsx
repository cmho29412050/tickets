import React from 'react';
import { CountdownBoard } from './components/CountdownBoard';
import { VideoPlayer } from './components/VideoPlayer';
import { StrategyChecklist } from './components/StrategyChecklist';
import { CopywriterGenerator } from './components/CopywriterGenerator';
import { CardCanvasGenerator } from './components/CardCanvasGenerator';
import { Heart, ExternalLink } from 'lucide-react';

const App: React.FC = () => {
  const voteLink = 'https://event.wonderfulfood.com.tw/vote/489?openExternalBrowser=1';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-rose-500 selection:text-white pb-12">
      {/* 頂部裝飾背景光源 */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[350px] bg-gradient-to-b from-rose-950/20 via-slate-900/5 to-transparent rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* 導航欄 */}
      <header className="w-full border-b border-slate-900/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-600 to-amber-500 flex items-center justify-center text-white font-extrabold text-sm shadow shadow-rose-950/40">
              489
            </div>
            <div>
              <span className="text-sm font-black tracking-wider text-slate-100">NO.489 VOTE RESCUE</span>
              <span className="text-[10px] font-bold text-rose-500 ml-1.5 px-1 rounded bg-rose-950/50 border border-rose-500/20">
                HUB
              </span>
            </div>
          </div>
          
          <div className="hidden sm:flex items-center gap-6 text-xs text-slate-400 font-semibold">
            <a href="#video-section" className="hover:text-slate-200 transition-colors">宣傳影片</a>
            <a href="#checklist-section" className="hover:text-slate-200 transition-colors">搶救清單</a>
            <a href="#copywriter-section" className="hover:text-slate-200 transition-colors">複製文案</a>
            <a href="#canvas-section" className="hover:text-slate-200 transition-colors">自製圖卡</a>
          </div>
        </div>
      </header>

      {/* 主要內容區 */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-6 space-y-8">
        
        {/* 第一區：黃金倒數看板 */}
        <section className="w-full">
          <CountdownBoard />
        </section>

        {/* 標題、簡介與大投票按鈕 */}
        <section className="text-center max-w-3xl mx-auto py-4 space-y-6">
          <div className="space-y-2">
            <div className="inline-block bg-rose-950/40 border border-rose-500/30 text-rose-400 text-[10px] md:text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
              🔥 決戰倒數第 2 天 🔥
            </div>
            <h1 className="text-2xl md:text-4xl font-black text-slate-100 tracking-tight leading-tight">
              幫助她們 <span className="bg-clip-text text-transparent bg-gradient-to-r from-rose-400 to-amber-400">驚天逆轉衝向第一</span><br />挺進台東總決賽！
            </h1>
            <p className="text-xs md:text-sm text-slate-400 leading-relaxed max-w-2xl mx-auto">
              圓夢的關鍵時刻，急需所有朋友們力挺到底！懇請大家「點擊下方按鈕」投下致勝一票，並號召身邊親友一起熱血催票，助她們衝向第一，挺進台東總決賽！
            </p>
          </div>

          {/* 醒目的投票 CTA 按鈕 */}
          <div className="flex flex-col items-center gap-3">
            <a
              href={voteLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 hover:from-rose-500 hover:to-amber-400 text-white font-extrabold py-4 px-8 rounded-2xl text-sm md:text-base transition-all duration-300 hover:scale-[1.03] active:scale-95 shadow-lg shadow-rose-900/20"
            >
              👉 點擊連結 • 立刻投 No.489 👈
              <ExternalLink size={18} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
            <div className="text-[11px] text-slate-500 bg-slate-900/60 px-3.5 py-1.5 rounded-lg border border-slate-900">
              ⏳ 投票截止時間：<span className="text-slate-300 font-semibold">6/22 (一) 12:00</span> （每人每天可投一票！）
              <span className="mx-2 text-slate-700">|</span>
              🏅 作品位置：<span className="text-rose-400 font-semibold">No.489 第一頁往後算第二個作品</span>
            </div>
          </div>
        </section>

        {/* 第二區：多媒體播放器與互動 Checklist (Grid 排版) */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div id="video-section" className="scroll-mt-20">
            <VideoPlayer />
          </div>
          <div id="checklist-section" className="scroll-mt-20">
            <StrategyChecklist />
          </div>
        </section>

        {/* 分割線 */}
        <hr className="border-slate-900" />

        {/* 第三區：文宣產生器 */}
        <section id="copywriter-section" className="scroll-mt-20">
          <CopywriterGenerator />
        </section>

        {/* 第四區：圖卡產生器 */}
        <section id="canvas-section" className="scroll-mt-20">
          <CardCanvasGenerator />
        </section>

      </main>

      {/* 頁尾 */}
      <footer className="w-full border-t border-slate-950 mt-12 pt-8 text-center text-xs text-slate-500 space-y-3">
        <div className="flex justify-center items-center gap-1">
          <span>用行動支持夢想</span>
          <Heart size={10} className="text-rose-500 fill-rose-500" />
          <span>No.489 台東總決賽搶救小組</span>
        </div>
        <p className="max-w-md mx-auto text-[11px] text-slate-600">
          您的每一票，都是對她們熱情追夢最大的肯定。本平台為支持者自發性建立之催票輔助工具。
        </p>
      </footer>
    </div>
  );
};

export default App;
