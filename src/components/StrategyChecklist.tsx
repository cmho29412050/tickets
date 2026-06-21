import React, { useState } from 'react';
import { CheckCircle2, Circle, Sparkles, Award } from 'lucide-react';

interface ChecklistItem {
  id: string;
  category: 'social' | 'action' | 'deep';
  text: string;
  weight: number;
}

export const StrategyChecklist: React.FC = () => {
  const [items] = useState<ChecklistItem[]>([
    // 每日行動
    { id: 'a1', category: 'action', text: '今日已點擊連結完成投票 (No.489，第一頁往後算第二個)', weight: 25 },
    { id: 'a2', category: 'action', text: '手機設定每日提醒鬧鐘，確保在 6/22 12:00 前每天投票', weight: 15 },
    // 社群宣傳
    { id: 's1', category: 'social', text: '在常用 LINE 群組（家族、死黨群）中轉發「搶救短訊與影片」', weight: 20 },
    { id: 's2', category: 'social', text: '在 IG Story / FB 限時動態貼出投票截圖並附上投票連結', weight: 15 },
    { id: 's3', category: 'social', text: '在 Threads 或個人臉書發布公開貼文，為 No.489 宣傳', weight: 10 },
    // 深度拉票
    { id: 'd1', category: 'deep', text: '私訊至少 5 位摯友，懇請他們協助投票，並每天提醒一次', weight: 15 },
  ]);

  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // 計算達成率
  const totalWeight = items.reduce((acc, curr) => acc + curr.weight, 0);
  const checkedWeight = items
    .filter((item) => checkedIds.includes(item.id))
    .reduce((acc, curr) => acc + curr.weight, 0);
  
  const percentage = Math.round((checkedWeight / totalWeight) * 100);

  const getFeedbackMessage = () => {
    if (percentage === 0) return '尚未開始行動，倒數階段每一票都很珍貴，立即出發！';
    if (percentage < 40) return '完成第一步！每天持續投票，是保持得票率的根本！';
    if (percentage < 70) return '進度過半！您的 LINE 轉發與宣傳將帶來直接的親友選票！';
    if (percentage < 100) return '即將達成滿分！您是 No.489 挺進台東最強的催票先鋒！';
    return '恭喜達成 100% 催票！她們能挺進台東總決賽，有您最大的一份力！✨';
  };

  return (
    <div className="glass-panel rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
      {/* 裝飾背景 */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-amber-500/5 rounded-full blur-[40px] pointer-events-none" />

      {/* 標題 */}
      <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-amber-400">
            <Sparkles size={20} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100">搶救 No.489 行動清單</h3>
            <p className="text-xs text-slate-400">系統性拉票，點滴匯聚，衝向台東總決賽</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
          <Award size={16} className="text-amber-500" />
          <span className="text-xs font-semibold text-slate-300">熱血先鋒</span>
        </div>
      </div>

      {/* 達成率進度條 */}
      <div className="bg-slate-950/80 border border-slate-900 rounded-xl p-5 mb-6 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-400">搶救催票達成率</span>
          <span className="text-sm font-mono font-extrabold text-amber-500">{percentage}%</span>
        </div>
        <div className="w-full bg-slate-900 rounded-full h-3 overflow-hidden border border-slate-800">
          <div
            className="h-full bg-gradient-to-r from-rose-500 to-amber-500 transition-all duration-500 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <p className="text-xs text-slate-300 italic pt-1">{getFeedbackMessage()}</p>
      </div>

      {/* 策略分組勾選區 */}
      <div className="space-y-6">
        {/* 每日核心行動 */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400 mb-3 border-l-2 border-rose-500 pl-2">
            每日必要任務（基石選票）
          </h4>
          <div className="space-y-2">
            {items
              .filter((item) => item.category === 'action')
              .map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all duration-200 ${
                    checkedIds.includes(item.id)
                      ? 'bg-rose-950/20 border-rose-500/40 text-slate-200 shadow-sm'
                      : 'bg-slate-900/40 border-slate-850 text-slate-400 hover:bg-slate-900/60 hover:text-slate-300'
                  }`}
                >
                  <button className="shrink-0 mt-0.5 transition-colors">
                    {checkedIds.includes(item.id) ? (
                      <CheckCircle2 size={18} className="text-rose-500 fill-rose-950/50" />
                    ) : (
                      <Circle size={18} className="text-slate-600" />
                    )}
                  </button>
                  <div className="flex justify-between w-full">
                    <span className="text-xs font-medium leading-relaxed">{item.text}</span>
                    <span className="text-[10px] font-mono font-semibold bg-slate-800 border border-slate-700/50 text-slate-400 px-1.5 py-0.5 rounded shrink-0 ml-2">
                      +{item.weight}%
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* 社群空戰 */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 border-l-2 border-amber-500 pl-2">
            社群空戰（擴散覆蓋率）
          </h4>
          <div className="space-y-2">
            {items
              .filter((item) => item.category === 'social')
              .map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all duration-200 ${
                    checkedIds.includes(item.id)
                      ? 'bg-amber-950/20 border-amber-500/40 text-slate-200 shadow-sm'
                      : 'bg-slate-900/40 border-slate-850 text-slate-400 hover:bg-slate-900/60 hover:text-slate-300'
                  }`}
                >
                  <button className="shrink-0 mt-0.5 transition-colors">
                    {checkedIds.includes(item.id) ? (
                      <CheckCircle2 size={18} className="text-amber-500 fill-amber-950/50" />
                    ) : (
                      <Circle size={18} className="text-slate-600" />
                    )}
                  </button>
                  <div className="flex justify-between w-full">
                    <span className="text-xs font-medium leading-relaxed">{item.text}</span>
                    <span className="text-[10px] font-mono font-semibold bg-slate-800 border border-slate-700/50 text-slate-400 px-1.5 py-0.5 rounded shrink-0 ml-2">
                      +{item.weight}%
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* 深度催票 */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 border-l-2 border-slate-500 pl-2">
            深度固票（高機率轉化）
          </h4>
          <div className="space-y-2">
            {items
              .filter((item) => item.category === 'deep')
              .map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all duration-200 ${
                    checkedIds.includes(item.id)
                      ? 'bg-slate-900 border-slate-700 text-slate-200 shadow-sm'
                      : 'bg-slate-900/40 border-slate-850 text-slate-400 hover:bg-slate-900/60 hover:text-slate-300'
                  }`}
                >
                  <button className="shrink-0 mt-0.5 transition-colors">
                    {checkedIds.includes(item.id) ? (
                      <CheckCircle2 size={18} className="text-slate-400" />
                    ) : (
                      <Circle size={18} className="text-slate-600" />
                    )}
                  </button>
                  <div className="flex justify-between w-full">
                    <span className="text-xs font-medium leading-relaxed">{item.text}</span>
                    <span className="text-[10px] font-mono font-semibold bg-slate-800 border border-slate-700/50 text-slate-400 px-1.5 py-0.5 rounded shrink-0 ml-2">
                      +{item.weight}%
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};
