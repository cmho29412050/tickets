import React, { useState, useEffect, useRef } from 'react';
import { Palette, Download } from 'lucide-react';

type BgThemeType = 'rose-dark' | 'amber-dark' | 'slate-dark';

export const CardCanvasGenerator: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [workNumber, setWorkNumber] = useState('489');
  const [slogan, setSlogan] = useState('決戰倒數！挺進台東總決賽！');
  const [subSlogan, setSubSlogan] = useState('第一頁往後算第二個作品');
  const [additionalText, setAdditionalText] = useState('每人每天皆可投下致勝一票！');
  const [bgTheme, setBgTheme] = useState<BgThemeType>('rose-dark');

  const themeColors: Record<BgThemeType, { start: string; end: string; accent: string }> = {
    'rose-dark': { start: '#311017', end: '#0f0406', accent: '#f43f5e' },
    'amber-dark': { start: '#2e1c0c', end: '#0c0702', accent: '#f59e0b' },
    'slate-dark': { start: '#1e293b', end: '#020617', accent: '#38bdf8' }
  };

  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 設置畫布寬高 (正方形，適合 LINE 與社群貼圖)
    canvas.width = 600;
    canvas.height = 600;

    const colors = themeColors[bgTheme];

    // 1. 繪製背景漸層
    const gradient = ctx.createLinearGradient(0, 0, 0, 600);
    gradient.addColorStop(0, colors.start);
    gradient.addColorStop(1, colors.end);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 600, 600);

    // 2. 外圍粗裝飾邊框
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 16;
    ctx.strokeRect(8, 8, 584, 584);

    // 3. 內側發光細邊框
    ctx.strokeStyle = colors.accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 20, 560, 560);

    // 幾何背景線條
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 600; i += 40) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 600);
      ctx.stroke();
    }

    // 4. 頂部「決戰告急」徽章
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(160, 45, 280, 48);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(164, 49, 272, 40);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 24px "Microsoft JhengHei", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🚨 決 戰 搶 救 🚨', 300, 69);

    // 5. 繪製圓圈（放作品號次）
    const circleX = 300;
    const circleY = 210;
    const radius = 70;

    // 外發光圈
    ctx.shadowColor = colors.accent;
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.arc(circleX, circleY, radius + 4, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    // 內圈（紅）
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.arc(circleX, circleY, radius, 0, Math.PI * 2);
    ctx.fillStyle = '#e11d48';
    ctx.fill();

    // 繪製編號 (字型大小根據位數調整，防止超出)
    ctx.fillStyle = '#ffffff';
    const numLen = workNumber.length;
    let fontSize = 65;
    if (numLen > 3) fontSize = 40;
    else if (numLen === 3) fontSize = 48;
    ctx.font = `900 ${fontSize}px "Arial", sans-serif`;
    ctx.fillText(workNumber, circleX, circleY - 5);

    // 編號下方寫「作品」
    ctx.font = 'bold 15px "Microsoft JhengHei", sans-serif';
    ctx.fillText('作品編號', circleX, circleY + radius - 22);

    // 6. 主標題 (Slogan) - 亮黃色突顯
    ctx.fillStyle = '#f59e0b';
    ctx.font = '900 38px "Microsoft JhengHei", sans-serif';
    
    ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;
    ctx.fillText(slogan, 300, 360);
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    // 7. 副標題（位置說明）
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px "Microsoft JhengHei", sans-serif';
    ctx.fillText(subSlogan, 300, 420);

    // 8. 補充提示（每天一票）
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '500 20px "Microsoft JhengHei", sans-serif';
    ctx.fillText(additionalText, 300, 470);

    // 9. 底部小字
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.font = '12px "Microsoft JhengHei", sans-serif';
    ctx.fillText('投票截止：6/22 (一) 12:00 • 懇請點擊連結投票', 300, 545);
  };

  useEffect(() => {
    drawCanvas();
  }, [workNumber, slogan, subSlogan, additionalText, bgTheme]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `搶救作品_No${workNumber}.png`;
    link.href = dataUrl;
    link.click();
  };

  return (
    <div className="glass-panel rounded-2xl p-6 md:p-8 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-rose-400">
          <Palette size={20} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-100">No.{workNumber} 專屬搶救圖卡生成器</h3>
          <p className="text-xs text-slate-400">即時產生催票圖卡，下載後可直接轉發至 LINE 群組中</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* 左側編輯欄 */}
        <div className="lg:col-span-6 space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-1">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                作品編號
              </label>
              <input
                type="text"
                maxLength={6}
                value={workNumber}
                onChange={(e) => setWorkNumber(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-rose-500 text-center transition-colors font-mono font-bold"
                placeholder="489"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                背景配色主題
              </label>
              <div className="flex gap-2 h-[38px]">
                <button
                  type="button"
                  onClick={() => setBgTheme('rose-dark')}
                  className={`flex-1 rounded-lg border text-[11px] font-semibold transition-all ${
                    bgTheme === 'rose-dark'
                      ? 'bg-rose-950/40 border-rose-500 text-rose-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  危機深紅
                </button>
                <button
                  type="button"
                  onClick={() => setBgTheme('amber-dark')}
                  className={`flex-1 rounded-lg border text-[11px] font-semibold transition-all ${
                    bgTheme === 'amber-dark'
                      ? 'bg-amber-950/40 border-amber-500 text-amber-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  熱血亮橘
                </button>
                <button
                  type="button"
                  onClick={() => setBgTheme('slate-dark')}
                  className={`flex-1 rounded-lg border text-[11px] font-semibold transition-all ${
                    bgTheme === 'slate-dark'
                      ? 'bg-slate-900 border-slate-500 text-slate-100'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  低調深藍
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              主標題標語
            </label>
            <input
              type="text"
              maxLength={20}
              value={slogan}
              onChange={(e) => setSlogan(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-rose-500 transition-colors"
              placeholder="決戰倒數！挺進台東總決賽！"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              副標題標語（位置說明）
            </label>
            <input
              type="text"
              maxLength={22}
              value={subSlogan}
              onChange={(e) => setSubSlogan(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-rose-500 transition-colors"
              placeholder="第一頁往後算第二個作品"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              補充說明文字
            </label>
            <input
              type="text"
              maxLength={24}
              value={additionalText}
              onChange={(e) => setAdditionalText(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-rose-500 transition-colors"
              placeholder="每人每天皆可投下致勝一票！"
            />
          </div>
        </div>

        {/* 右側畫布預覽與下載 */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center space-y-4">
          <div className="w-full max-w-[280px] md:max-w-[320px] aspect-square rounded-xl overflow-hidden border border-slate-800 shadow-2xl bg-black">
            <canvas
              ref={canvasRef}
              className="w-full h-full object-cover"
            />
          </div>

          <button
            onClick={handleDownload}
            className="w-full max-w-[280px] md:max-w-[320px] flex items-center justify-center gap-2 text-xs py-3 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white font-bold transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-md shadow-rose-950/20"
          >
            <Download size={15} />
            下載搶救圖卡 (PNG)
          </button>
        </div>
      </div>
    </div>
  );
};
