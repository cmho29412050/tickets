import React, { useState } from 'react';
import { Copy, FileText, Check, RotateCcw } from 'lucide-react';

type StyleType = 'original' | 'daily' | 'crisis' | 'minimal';

export const CopywriterGenerator: React.FC = () => {
  const [signature, setSignature] = useState('');
  const [activeTab, setActiveTab] = useState<StyleType>('original');
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  const getCopywriters = (): Record<StyleType, string> => {
    const link = 'https://event.wonderfulfood.com.tw/vote/489?openExternalBrowser=1';
    const sigText = signature ? `\n\n— ${signature} 敬上` : '';

    const contents: Record<StyleType, string> = {
      original: `🚨決戰倒數！🚨
圓夢的關鍵時刻，急需所有的朋友們力挺到底！懇請大家今天「點擊連結」投下致勝一票，並號召身邊親友一起熱血催票，助她們驚天逆轉衝向第一，挺進台東總決賽！

👉 點擊連結・立刻投票 👈
${link}
⏳ 投票時間：6/15起至 6/22（一）12:00（每人每天可投一票！）
🏅 作品位置：No.489 第一頁往後算第二個作品

您的每一票，都是對她們熱情追夢最大的肯定。謝謝大家！❤️${sigText}`,

      daily: `🔥【每日投票提醒！No.489 投票】🔥
今天你投票了嗎？
這場進入台東總決賽的爭奪戰，每個人每天都能投一票！
少一票，我們的夢想就可能停下；多一票，就能助她們逆轉勝！

拜託大家花 10 秒鐘點擊下方連結，幫 No.489 投下一票：
👉 ${link}
（💡 作品在第一頁往後算第二個作品喔！）

感謝大家的熱血相挺，我們每天一起投起來！✨${sigText}`,

      crisis: `🚨【告急！最後關頭！差你一票！】🚨
投票只到 6/22（一）中午 12:00！我們現在正處於勝負一線間的激烈拉鋸戰！
如果我們因為「以為穩了」或忘記投票而鬆懈，一切努力都將功虧一簣。

懇請大家今天務必點擊連結，投下 No.489 關鍵一票：
👉 ${link}
🏅 位置：No.489（第一頁往後算第二個作品）

這一次，她們需要我們所有人挺到底！請轉發影片與此訊息給您身邊的所有群組，救急！🙏${sigText}`,

      minimal: `🎯 挺進台東決賽！No.489 缺你一票！
每人每天都可以投一票，請點擊連結立刻支持：
👉 ${link}
💡 找作品：No.489（第一頁往後算第二個）
請幫忙分享出去，一起熱血追夢！謝謝大家！❤️${sigText}`
    };

    return contents;
  };

  const handleCopy = (text: string, type: StyleType) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(type);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const copywriters = getCopywriters();

  return (
    <div className="glass-panel rounded-2xl p-6 md:p-8 shadow-xl">
      <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-rose-400">
            <FileText size={20} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100">No.489 專屬催票文宣產生器</h3>
            <p className="text-xs text-slate-400">一鍵生成適用於 LINE 群組、社群平台的推廣文宣</p>
          </div>
        </div>
        <button
          onClick={() => setSignature('')}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 transition-colors"
        >
          <RotateCcw size={13} />
          清除署名
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 左側：署名輸入 */}
        <div className="lg:col-span-4 space-y-4 bg-slate-900/40 p-5 rounded-xl border border-slate-800/80 flex flex-col justify-center">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              拉票人署名（選填）
            </label>
            <input
              type="text"
              maxLength={12}
              value={signature}
              onChange={(e) => setSignature(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-rose-500 transition-colors"
              placeholder="例如：小明、三年二班全體"
            />
            <p className="text-[10px] text-slate-500 mt-2">
              輸入署名後，系統會自動在複製的文案尾端加上「— XXX 敬上」，讓拉票更有親和力。
            </p>
          </div>
        </div>

        {/* 右側：文案切換與複製 */}
        <div className="lg:col-span-8 flex flex-col justify-between space-y-4">
          {/* Tabs */}
          <div className="flex bg-slate-950/80 p-1 rounded-lg border border-slate-900 overflow-x-auto">
            <button
              onClick={() => setActiveTab('original')}
              className={`flex-1 min-w-[70px] text-xs py-2 rounded-md transition-all font-medium whitespace-nowrap ${
                activeTab === 'original'
                  ? 'bg-rose-600/25 border border-rose-500/30 text-rose-200 shadow-sm'
                  : 'text-slate-400 hover:text-slate-300'
              }`}
            >
              熱血原版
            </button>
            <button
              onClick={() => setActiveTab('daily')}
              className={`flex-1 min-w-[70px] text-xs py-2 rounded-md transition-all font-medium whitespace-nowrap ${
                activeTab === 'daily'
                  ? 'bg-rose-600/25 border border-rose-500/30 text-rose-200 shadow-sm'
                  : 'text-slate-400 hover:text-slate-300'
              }`}
            >
              每日投票
            </button>
            <button
              onClick={() => setActiveTab('crisis')}
              className={`flex-1 min-w-[70px] text-xs py-2 rounded-md transition-all font-medium whitespace-nowrap ${
                activeTab === 'crisis'
                  ? 'bg-rose-600/25 border border-rose-500/30 text-rose-200 shadow-sm'
                  : 'text-slate-400 hover:text-slate-300'
              }`}
            >
              告急衝刺
            </button>
            <button
              onClick={() => setActiveTab('minimal')}
              className={`flex-1 min-w-[70px] text-xs py-2 rounded-md transition-all font-medium whitespace-nowrap ${
                activeTab === 'minimal'
                  ? 'bg-rose-600/25 border border-rose-500/30 text-rose-200 shadow-sm'
                  : 'text-slate-400 hover:text-slate-300'
              }`}
            >
              極簡推廣
            </button>
          </div>

          {/* 顯示文案區 */}
          <div className="relative flex-1 bg-slate-950 border border-slate-900 rounded-xl p-5 min-h-[200px] flex flex-col justify-between">
            <pre className="text-xs text-slate-300 font-sans whitespace-pre-wrap leading-relaxed select-all">
              {copywriters[activeTab]}
            </pre>

            <div className="flex justify-end pt-4 border-t border-slate-900/60 mt-4">
              <button
                onClick={() => handleCopy(copywriters[activeTab], activeTab)}
                className="flex items-center gap-2 text-xs py-2 px-4 rounded-lg bg-rose-600/90 hover:bg-rose-600 text-white font-semibold transition-all active:scale-95 shadow shadow-rose-950/20"
              >
                {copiedIndex === activeTab ? (
                  <>
                    <Check size={14} />
                    已複製文案！
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    複製此文案
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
