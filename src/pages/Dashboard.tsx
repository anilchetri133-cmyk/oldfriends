
import { motion } from 'motion/react';
import { Coffee, Flame, ArrowRight } from 'lucide-react';
import { Friend } from '../constants';
import { Task, StudySession, UserSettings } from '../hooks/useLocalStorage';

interface DashboardProps {
  tasks: Task[];
  sessions: StudySession[];
  settings: UserSettings;
  selectedFriend: Friend;
  onNavigate: (page: any) => void;
}

export default function Dashboard({ tasks, sessions, settings, selectedFriend, onNavigate }: DashboardProps) {
  // Calculate today's study time
  const today = new Date().setHours(0, 0, 0, 0);
  const todaySessions = sessions.filter(s => s.startTime >= today);
  const totalMinutes = todaySessions.reduce((acc, s) => acc + s.duration, 0);
  
  // Calculate streak (simplified for MVP)
  const streak = 6; // Mock for now or calculate from sessions

  const progress = Math.min((totalMinutes / settings.studyGoalMinutes) * 100, 100);

  const getRandomQuote = () => {
    return selectedFriend.quotes[Math.floor(Math.random() * selectedFriend.quotes.length)];
  };

  const getWelcomeMessage = () => {
    const hour = new Date().getHours();
    if (hour < 5 || hour >= 23) return `深夜了，${selectedFriend.name} 建议你早点休息。`;
    if (hour < 10) return `早安！Central Perk 的咖啡已经准备好了。`;
    if (hour < 12) return `上午好，Ross 已经开始学习了。`;
    if (hour < 14) return `记得跟 Joey 一样好好吃午饭。`;
    if (hour < 18) return `下午茶时间到！Monica 刚烤好了小饼干。`;
    return `晚上好，今天也要像 Chandler 一样努力工作（吐槽）哦。`;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="flex flex-col items-center justify-center space-y-2 py-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white rounded-2xl shadow-sm border border-natural-border/30">
            <Coffee className="text-natural-text" size={28} />
          </div>
          <h1 className="text-3xl font-black tracking-[0.15em] text-natural-text uppercase">Central Perk</h1>
        </div>
        <p className="text-natural-secondary italic font-serif text-sm text-center">“{getWelcomeMessage()}”</p>
      </header>

      {/* Main Stats Card */}
      <section className={`p-2 rounded-[48px] shadow-sm relative overflow-hidden transition-all border ${settings.darkMode ? 'bg-gray-900 border-gray-800' : 'bg-natural-light border-natural-border'}`}>
        <div className={`p-8 rounded-[40px] ${settings.darkMode ? 'bg-gray-950' : 'bg-white'} space-y-6 relative z-10`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]"></span>
              <h2 className={`text-[10px] font-black uppercase tracking-[0.2em] ${settings.darkMode ? 'text-gray-400' : 'text-natural-muted'}`}>Central Perk 营业中</h2>
            </div>
            <Coffee className={settings.darkMode ? 'text-purple-400' : 'text-natural-primary'} size={20} />
          </div>
          
          <div className="flex items-baseline gap-2">
            <span className={`text-7xl font-black font-mono tracking-tighter ${settings.darkMode ? 'text-white' : 'text-natural-text'}`}>{Math.floor(totalMinutes / 60)}h</span>
            <span className={`text-4xl font-black font-mono tracking-tighter ${settings.darkMode ? 'text-gray-400' : 'text-natural-secondary'}`}>{totalMinutes % 60}m</span>
          </div>

          {/* Coffee Cup Progress Bar - Using the theme's style */}
          <div className="space-y-4">
            <div className={`h-5 w-full ${settings.darkMode ? 'bg-gray-800' : 'bg-natural-light'} rounded-full overflow-hidden p-1 border ${settings.darkMode ? 'border-gray-700' : 'border-natural-border/50'}`}>
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                className={`h-full rounded-full transition-all shadow-sm ${settings.darkMode ? 'bg-purple-500' : 'bg-natural-text'}`}
              />
            </div>
            <div className={`flex justify-between text-[11px] font-black uppercase tracking-[0.15em] ${settings.darkMode ? 'text-gray-300' : 'text-natural-text/80'}`}>
              <span>今日已学</span>
              <span>目标 {settings.studyGoalMinutes}M</span>
            </div>
          </div>
        </div>

        {/* Decorative background Coffee cup icon */}
        <Coffee className="absolute -bottom-6 -right-6 w-32 h-32 opacity-10 rotate-12 text-natural-primary pointer-events-none" />
      </section>

      {/* Streak and Action Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className={`p-6 rounded-[32px] flex flex-col justify-between transition-colors border-2 shadow-sm ${settings.darkMode ? 'bg-gray-900 border-gray-800' : 'bg-natural-accent/40 border-natural-border/50'}`}>
          <div className="flex flex-col space-y-3">
            <p className={`text-[10px] uppercase tracking-[0.2em] font-black ${settings.darkMode ? 'text-gray-500' : 'text-natural-secondary'}`}>连坐沙发</p>
            <div className={`flex items-center gap-3 ${settings.darkMode ? 'text-white' : 'text-natural-text'}`}>
              <span className="text-2xl filter drop-shadow-sm">🔥</span>
              <span className="text-3xl font-black">{streak} 天</span>
            </div>
          </div>
        </div>

        <button 
          onClick={() => onNavigate('timer')}
          className={`p-6 rounded-[32px] flex flex-col justify-between group transition-all transform active:scale-95 shadow-xl ${settings.darkMode ? 'bg-purple-800 text-white' : 'bg-natural-primary text-white shadow-natural-primary/30 border-2 border-natural-primary/50'}`}
        >
          <p className="text-[10px] uppercase tracking-[0.2em] font-black opacity-80">开始学习</p>
          <div className="flex items-center justify-between w-full mt-2">
            <span className="text-xl font-black">进入 Perk</span>
            <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform opacity-70" />
          </div>
        </button>
      </div>

      {/* Character Companion Section */}
      <section className={`p-6 rounded-[32px] border transition-all relative overflow-hidden ${settings.darkMode ? 'border-gray-800 bg-gray-900/50' : 'border-natural-border bg-natural-text text-white shadow-xl'}`}>
        <div className="absolute -right-4 -bottom-4 opacity-10 rotate-12">
          <span className="text-[80px]">{selectedFriend.avatar}</span>
        </div>
        
        <div className="relative z-10 flex flex-col space-y-4">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-full bg-natural-base flex items-center justify-center border-2 border-natural-accent overflow-hidden">
                <span className="text-2xl">{selectedFriend.avatar}</span>
             </div>
             <div>
                <p className="font-black text-xs uppercase tracking-widest">{selectedFriend.name} <span className="font-light opacity-50">监督你</span></p>
             </div>
          </div>
          
          <blockquote className="text-lg italic font-serif leading-relaxed">
            “{getRandomQuote()}”
          </blockquote>

          <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest opacity-70 italic text-natural-text">
            <span>学术监督中...</span>
            <span>{selectedFriend.name} {selectedFriend.id === 'ross' ? 'Geller, Ph.D.' : selectedFriend.id === 'monica' ? 'Geller' : selectedFriend.id === 'chandler' ? 'Bing' : selectedFriend.id === 'joey' ? 'Tribbiani' : selectedFriend.id === 'phoebe' ? 'Buffay' : 'Green'}</span>
          </div>
        </div>
      </section>

      {/* Monica's List Peek */}
      <section className={`p-6 rounded-[32px] border transition-all ${settings.darkMode ? 'bg-gray-900 border-gray-800' : 'bg-natural-border bg-opacity-20 border-natural-border'}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-natural-text">Monica 的学习清单</h3>
          <button onClick={() => onNavigate('tasks')} className="text-[10px] font-black text-natural-secondary border-b-2 border-natural-secondary pb-0.5">管理任务</button>
        </div>
        <div className="space-y-3">
          {tasks.length > 0 ? (
            tasks.slice(0, 3).map((task) => (
              <div key={task.id} className={`flex items-center gap-3 p-3 bg-white dark:bg-gray-900 rounded-2xl shadow-md border-l-4 ${
                task.priority === 'ddl' ? 'border-orange-500' : task.priority === 'thesis' ? 'border-blue-500' : 'border-natural-primary'
              }`}>
                <div className={`w-3.5 h-3.5 rounded-full border-2 border-natural-border flex-shrink-0 ${task.completed ? 'bg-natural-primary' : 'bg-transparent'}`} />
                <span className={`text-[13px] font-black leading-tight truncate ${task.completed ? 'line-through opacity-30 italic' : 'text-natural-text'}`}>{task.text}</span>
              </div>
            ))
          ) : (
            <button onClick={() => onNavigate('tasks')} className="w-full py-4 border-2 border-dashed border-natural-muted rounded-2xl text-natural-primary font-black text-[10px] uppercase tracking-widest hover:bg-white transition-all">
              Monica 帮你记下来
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
