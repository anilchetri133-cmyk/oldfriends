
import { Coffee, Home, Clock, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { StudySession, UserSettings } from '../hooks/useLocalStorage';
import { STUDY_MODES } from '../constants';

interface StatsPageProps {
  sessions: StudySession[];
  settings: UserSettings;
  onNavigate: (page: any) => void;
}

export default function StatsPage({ sessions, settings, onNavigate }: StatsPageProps) {
  // Aggregate stats
  const totalMinutes = sessions.reduce((acc, s) => acc + s.duration, 0);
  const coffeeCount = Math.floor(totalMinutes / 25);
  
  const modeCounts = sessions.reduce((acc, s) => {
    acc[s.mode] = (acc[s.mode] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const mostUsedModeId = Object.entries(modeCounts).sort((a, b) => b[1] - a[1])[0]?.[0];
  const mostUsedMode = STUDY_MODES.find(m => m.id === mostUsedModeId) || STUDY_MODES[0];

  const weeklyData = [
    { day: 'M', value: 45 },
    { day: 'T', value: 90 },
    { day: 'W', value: 60 },
    { day: 'T', value: 120 },
    { day: 'F', value: 30 },
    { day: 'S', value: 0 },
    { day: 'S', value: 0 },
  ]; // Mocking weekly distribution for chart visual

  return (
    <div className="space-y-8">
      <header className="space-y-1">
        <h1 className="text-3xl font-black tracking-tight text-natural-text uppercase">学习统计</h1>
        <p className="text-sm italic font-serif text-natural-secondary">“来看看这一周的进度。”</p>
      </header>

      {/* Summary Row */}
      <div className="grid grid-cols-2 gap-4">
        <div className={`p-8 rounded-[32px] transition-colors border ${settings.darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-natural-border shadow-sm'}`}>
          <Coffee className="text-natural-primary mb-3" size={32} />
          <div className="text-4xl font-black font-mono tracking-tighter">{coffeeCount}</div>
          <div className="text-[10px] font-black opacity-30 uppercase tracking-[0.2em] mt-2">累计咖啡消耗</div>
        </div>
        <div className={`p-8 rounded-[32px] transition-colors border ${settings.darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-natural-border shadow-sm'}`}>
          <Clock className="text-blue-500 mb-3" size={32} />
          <div className="text-4xl font-black font-mono tracking-tighter">{Math.floor(totalMinutes / 60)}h</div>
          <div className="text-[10px] font-black opacity-30 uppercase tracking-[0.2em] mt-2">总计专注时长</div>
        </div>
      </div>

      {/* Weekly Visual */}
      <section className={`p-8 rounded-[40px] transition-colors border ${settings.darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-natural-border shadow-sm'}`}>
        <h3 className="text-[10px] font-black opacity-30 mb-8 uppercase tracking-[0.3em] text-center">本周专注节奏</h3>
        <div className="flex justify-between items-end h-32 px-4 gap-2">
          {weeklyData.map((d, i) => (
            <div key={i} className="flex flex-col items-center gap-3 flex-1">
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: `${(d.value / 120) * 100}%` }}
                className={`w-full max-w-[14px] rounded-full transition-all duration-700 ${settings.darkMode ? 'bg-purple-500/50' : 'bg-natural-secondary'}`}
              />
              <span className="text-[10px] font-black opacity-30 uppercase">{d.day}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <div className="grid grid-cols-1 gap-4">
        <div className={`p-6 rounded-[32px] flex items-center gap-5 transition-colors border ${settings.darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-natural-border shadow-sm'}`}>
          <div className="w-14 h-14 rounded-2xl bg-natural-light flex items-center justify-center shadow-inner">
            <Home className="text-natural-primary" size={24} />
          </div>
          <div>
            <h4 className="text-sm font-black uppercase tracking-tight">最常学习地点</h4>
            <p className="text-xs font-serif italic text-natural-secondary mt-1">{mostUsedMode.scene} ({mostUsedMode.name})</p>
          </div>
        </div>

        <div className={`p-6 rounded-[32px] flex items-center gap-5 transition-colors border ${settings.darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-natural-border shadow-sm'}`}>
          <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center shadow-inner">
            <Clock className="text-blue-600" size={24} />
          </div>
          <div>
            <h4 className="text-sm font-black uppercase tracking-tight">学习时间偏好</h4>
            <p className="text-xs font-serif italic text-natural-secondary mt-1">🌃 你最常在凌晨学习 (熬夜本尊)</p>
          </div>
        </div>
      </div>

      {/* Friends Verdict */}
      <div className="p-8 bg-natural-text rounded-[40px] border-2 border-dashed border-white/20 text-center shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center text-[150px]">🛋️</div>
        <p className="text-lg italic font-serif text-white leading-relaxed relative z-10">
          “这一周你像 Ross 一样焦虑，但像 Monica 一样有条理。”
        </p>
      </div>
    </div>
  );
}
