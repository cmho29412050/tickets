import React, { useState, useEffect } from 'react';
import { ShieldAlert, AlertTriangle } from 'lucide-react';

export const CountdownBoard: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
    isEnded: false
  });

  const targetTime = new Date('2026-06-22T12:00:00+08:00').getTime();

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetTime - new Date().getTime();
      
      if (difference <= 0) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0, isEnded: true });
        return;
      }

      const hours = Math.floor(difference / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ hours, minutes, seconds, isEnded: false });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  const marqueeText = '🚨 【決戰倒數】圓夢的關鍵時刻，急需所有朋友們力挺到底！懇請大家今天「點擊連結」投下致勝一票，並號召身邊親友一起熱血催票，助她們驚天逆轉衝向第一，挺進台東總決賽！ 🚨 作品位置：No.489 第一頁往後算第二個作品（每人每天可投一票！） 🚨';

  return (
    <div className="w-full space-y-4">
      {/* 頂部告急跑馬燈 */}
      <div className="w-full bg-rose-950/80 border-y border-rose-500/30 py-2 overflow-hidden backdrop-blur-md">
        <div className="animate-marquee text-rose-200 text-sm font-semibold tracking-wide">
          {marqueeText}
        </div>
      </div>

      {/* 倒數計時主要看板 */}
      <div className="glass-panel rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
        {/* 背景裝飾微光 */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-amber-500/5 rounded-full blur-[60px] pointer-events-none" />

        {/* 標題與警示 */}
        <div className="flex items-center gap-4">
          <div className="p-4 rounded-full bg-rose-950/50 border border-rose-500/30 text-rose-500 animate-pulse">
            <ShieldAlert size={36} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
              <span className="text-xs uppercase font-bold tracking-widest text-rose-400">FINAL COUNTDOWN</span>
            </div>
            <h2 className="text-xl md:text-2xl font-black text-slate-100 mt-1 tracking-wide">
              {timeLeft.isEnded ? '投票活動已截止' : '決戰台東總決賽 • 倒數時刻'}
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-sm">
              圓夢的關鍵時刻！您的每一票，都是對她們熱情追夢最大的肯定。
            </p>
          </div>
        </div>

        {/* 倒數顯示 */}
        <div className="flex items-center gap-4">
          {!timeLeft.isEnded ? (
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-slate-900/90 border border-slate-800 rounded-xl flex items-center justify-center text-rose-500 font-mono text-3xl md:text-4xl font-extrabold shadow-inner">
                  {formatNumber(timeLeft.hours)}
                </div>
                <span className="text-[10px] text-slate-400 uppercase mt-1.5 tracking-wider">Hours</span>
              </div>
              <span className="text-2xl font-bold text-slate-500 -mt-5 font-mono">:</span>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-slate-900/90 border border-slate-800 rounded-xl flex items-center justify-center text-rose-500 font-mono text-3xl md:text-4xl font-extrabold shadow-inner">
                  {formatNumber(timeLeft.minutes)}
                </div>
                <span className="text-[10px] text-slate-400 uppercase mt-1.5 tracking-wider">Mins</span>
              </div>
              <span className="text-2xl font-bold text-slate-500 -mt-5 font-mono">:</span>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-slate-900/90 border border-slate-800 rounded-xl flex items-center justify-center text-rose-500 font-mono text-3xl md:text-4xl font-extrabold shadow-inner">
                  {formatNumber(timeLeft.seconds)}
                </div>
                <span className="text-[10px] text-slate-400 uppercase mt-1.5 tracking-wider">Secs</span>
              </div>
            </div>
          ) : (
            <div className="bg-slate-900/80 border border-slate-800 text-slate-300 font-semibold px-6 py-4 rounded-xl flex items-center gap-3">
              <AlertTriangle size={24} className="text-amber-500" />
              <div className="text-left">
                <div className="text-sm font-bold">投票已在 6/22 12:00 截止</div>
                <div className="text-xs text-slate-400">由衷感謝所有人的熱血支持與相挺！❤️</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
