
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Coffee, Film } from 'lucide-react';
import { StudySession } from '../hooks/useLocalStorage';

interface CalendarPageProps {
  sessions: StudySession[];
  onNavigate: (page: any) => void;
}

export default function CalendarPage({ sessions, onNavigate }: CalendarPageProps) {
  const now = new Date();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).getDay();
  
  const studyDays = sessions.reduce((acc, s) => {
    const d = new Date(s.startTime);
    if (d.getMonth() === now.getMonth()) {
      acc[d.getDate()] = (acc[d.getDate()] || 0) + s.duration;
    }
    return acc;
  }, {} as Record<number, number>);

  const monthName = now.toLocaleString('zh-CN', { month: 'long' });

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-black tracking-tight text-natural-text uppercase">打卡月历</h1>
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-full bg-natural-light dark:bg-gray-800 text-natural-text"><ChevronLeft size={18} /></button>
          <span className="text-sm font-black uppercase tracking-widest">{monthName}</span>
          <button className="p-2 rounded-full bg-natural-light dark:bg-gray-800 text-natural-text"><ChevronRight size={18} /></button>
        </div>
      </header>

      {/* Calendar Grid */}
      <div className="bg-white dark:bg-gray-900 rounded-[32px] p-8 shadow-sm border border-natural-border dark:border-gray-800">
        <div className="grid grid-cols-7 gap-3 mb-6">
          {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(d => (
            <div key={d} className="text-center text-[9px] font-black opacity-30 uppercase tracking-widest">{d}</div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 gap-3">
          {Array.from({ length: firstDayOfMonth }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const hasStudy = studyDays[day] > 0;
            const isToday = day === now.getDate();
            
            return (
              <motion.div
                key={day}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                className={`aspect-square rounded-xl flex flex-col items-center justify-center relative transition-all border-2 ${
                  isToday 
                    ? 'bg-natural-primary text-white shadow-lg shadow-natural-primary/20 border-natural-primary' 
                    : (hasStudy 
                        ? 'bg-natural-accent bg-opacity-20 border-natural-border' 
                        : 'bg-natural-light/50 dark:bg-gray-800/50 border-transparent')
                }`}
              >
                <span className={`text-xs font-black ${isToday ? 'text-white' : (hasStudy ? 'text-natural-text' : 'opacity-40')}`}>
                  {day}
                </span>
                {hasStudy && (
                  <div className="mt-1">
                    <Coffee size={10} className="text-natural-primary fill-natural-primary" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Encouragement Section */}
      <div className="bg-natural-accent bg-opacity-10 p-8 rounded-[32px] border-2 border-dashed border-natural-border dark:bg-gray-900/50 dark:border-gray-800">
         <div className="flex items-center gap-6">
            <div className="text-5xl drop-shadow-lg">🛋️</div>
            <div className="space-y-1">
               <h4 className="font-black text-lg text-natural-text uppercase italic">“连坐沙发 6 天”</h4>
               <p className="text-xs italic font-serif text-natural-secondary leading-relaxed">
                  昨天虽然很累，但大家都在，今天的 Central Perk 依然为你留了位置。
               </p>
            </div>
         </div>
      </div>

      {/* Legend */}
      <div className="flex gap-8 justify-center pb-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-natural-accent bg-opacity-20 border border-natural-border" />
          <span className="text-[9px] font-black uppercase tracking-widest opacity-40">已打卡 (☕)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-natural-light/50 dark:bg-gray-800" />
          <span className="text-[9px] font-black uppercase tracking-widest opacity-40">未打卡</span>
        </div>
      </div>
    </div>
  );
}
