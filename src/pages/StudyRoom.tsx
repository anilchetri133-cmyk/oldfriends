
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Pause, Play, X, Music, Volume2, Coffee } from 'lucide-react';
import { Friend, STUDY_MODES, StudyMode } from '../constants';
import { StudySession, UserSettings } from '../hooks/useLocalStorage';

interface StudyRoomProps {
  sessions: StudySession[];
  setSessions: (sessions: StudySession[]) => void;
  settings: UserSettings;
  selectedFriend: Friend;
  onNavigate: (page: any) => void;
}

export default function StudyRoom({ sessions, setSessions, settings, selectedFriend, onNavigate }: StudyRoomProps) {
  const [selectedMode, setSelectedMode] = useState<StudyMode>(STUDY_MODES[0]);
  const [timeLeft, setTimeLeft] = useState(selectedMode.duration * 60);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [showBreakReminder, setShowBreakReminder] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [quote, setQuote] = useState(selectedFriend.quotes[0]);
  const [showQuote, setShowQuote] = useState(false);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleComplete();
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  // Trigger break reminder every 25 minutes (1500 seconds)
  useEffect(() => {
    if (elapsedTime > 0 && elapsedTime % 1500 === 0) {
      setShowBreakReminder(true);
      setIsActive(false);
    }
  }, [elapsedTime]);

  // Random quotes during study
  useEffect(() => {
    if (isActive) {
      const quoteInterval = setInterval(() => {
        setQuote(selectedFriend.quotes[Math.floor(Math.random() * selectedFriend.quotes.length)]);
        setShowQuote(true);
        setTimeout(() => setShowQuote(false), 5000);
      }, 30000); // Every 30 seconds
      return () => clearInterval(quoteInterval);
    }
  }, [isActive, selectedFriend]);

  const handleComplete = () => {
    setIsActive(false);
    setElapsedTime(0);
    const newSession: StudySession = {
      id: Date.now().toString(),
      startTime: Date.now() - (selectedMode.duration * 60 * 1000),
      duration: selectedMode.duration,
      mode: selectedMode.id,
      friendId: selectedFriend.id,
    };
    setSessions([...sessions, newSession]);
    alert('Ross Approved! 这一集你完成得非常出色。');
    onNavigate('dashboard');
  };

  const toggleTimer = () => setIsActive(!isActive);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleModeChange = (mode: StudyMode) => {
    if (isActive && !confirm('更改模式会重置当前进度，确定吗？')) return;
    setSelectedMode(mode);
    setTimeLeft(mode.duration * 60);
    setElapsedTime(0);
    setIsActive(false);
  };

  return (
    <div className="flex flex-col h-full space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <button onClick={() => onNavigate('dashboard')} className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
          <X size={24} />
        </button>
        <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-full border border-natural-border dark:border-gray-700 shadow-sm">
          <Music size={16} className="text-natural-primary dark:text-purple-400" />
          <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-natural-text">{selectedMode.scene}</span>
        </div>
        <div className="w-10" /> {/* Spacer */}
      </div>

      {/* Timer Section */}
      <div className="flex-1 flex flex-col items-center justify-center space-y-10 py-10">
        <div className="relative">
          {/* Coffee Cup Themed Timer Container */}
          <div className="relative w-56 h-64 border-8 border-natural-primary rounded-b-[60px] rounded-t-lg bg-natural-light dark:bg-gray-900 dark:border-gray-700 overflow-hidden shadow-2xl">
              {/* Fill animation */}
              <motion.div 
                initial={{ height: '0%' }}
                animate={{ height: `${(timeLeft / (selectedMode.duration * 60)) * 100}%` }}
                className={`absolute bottom-0 w-full transition-all ${settings.darkMode ? 'bg-purple-600/50' : 'bg-natural-secondary shadow-inner'}`}
              />
              
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.span 
                  key={timeLeft}
                  initial={{ scale: 0.9, opacity: 0.8 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className={`text-6xl font-black font-mono tracking-tighter ${settings.darkMode ? 'text-white' : 'text-natural-text'} drop-shadow-sm`}
                >
                  {formatTime(timeLeft)}
                </motion.span>
                <span className={`text-[10px] font-black uppercase tracking-[0.15em] mt-1 ${settings.darkMode ? 'text-gray-300' : 'text-natural-primary'}`}>{selectedMode.name}</span>
              </div>
              
              {/* Coffee Handle */}
              <div className="absolute -right-12 top-10 w-16 h-24 border-8 border-natural-primary dark:border-gray-700 rounded-r-3xl"></div>
          </div>
        </div>

        {/* Character Companion */}
        <div className="relative h-20 w-full flex justify-center items-center">
          <AnimatePresence>
            {showQuote && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="absolute -top-16 p-3 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border dark:border-gray-700 text-xs italic max-w-[200px] text-center"
              >
                <div className="absolute -bottom-2 left-1/2 -translateX-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-white dark:border-t-gray-800"></div>
                “{quote}”
              </motion.div>
            )}
          </AnimatePresence>
          <div className="text-5xl animate-bounce-slow">
            {selectedFriend.avatar}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-8">
          <button 
            onClick={toggleTimer}
            className={`w-20 h-20 rounded-full flex items-center justify-center shadow-xl transition-all active:scale-90 transform hover:scale-105 ${
              isActive 
                ? 'bg-natural-light dark:bg-gray-800 text-natural-text dark:text-gray-200 border-2 border-natural-border' 
                : (settings.darkMode ? 'bg-purple-600 text-white' : 'bg-natural-primary text-white shadow-natural-primary/50')
            }`}
          >
            {isActive ? <Pause size={36} /> : <Play size={36} fill="currentColor" />}
          </button>
          
          <button 
            onClick={() => handleModeChange(selectedMode)}
            className="p-4 rounded-full bg-white dark:bg-gray-900 text-natural-muted border border-natural-border hover:bg-natural-base dark:hover:text-purple-400 transition-colors shadow-sm"
          >
             <X size={24} />
          </button>
        </div>
      </div>

      {/* Mode Selection */}
      <div className="p-6 bg-white dark:bg-gray-900 rounded-[32px] border border-natural-border dark:border-gray-800 shadow-sm">
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-natural-muted mb-4 px-2">学习场景</h4>
        <div className="grid grid-cols-2 gap-3">
          {STUDY_MODES.map((mode) => (
            <button
              key={mode.id}
              onClick={() => handleModeChange(mode)}
              className={`p-4 rounded-2xl text-left transition-all relative overflow-hidden ${
                selectedMode.id === mode.id 
                  ? (settings.darkMode ? 'bg-purple-900/50 border-purple-500/50' : 'bg-natural-light border-natural-primary ring-2 ring-natural-primary/20')
                  : 'bg-white dark:bg-gray-900 border-natural-border/30 dark:border-gray-800'
              } border-2 group`}
            >
              <div className="font-black text-xs uppercase text-natural-text group-hover:text-natural-primary transition-colors">{mode.name}</div>
              <div className="text-[10px] font-medium opacity-50 mt-1">{mode.duration}min</div>
            </button>
          ))}
        </div>
      </div>

      {/* Break Reminder Modal */}
      <AnimatePresence>
        {showBreakReminder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white dark:bg-gray-900 rounded-[40px] p-8 max-w-sm w-full text-center space-y-6 shadow-2xl border border-natural-border/50"
            >
              <div className="w-20 h-20 bg-natural-light dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Coffee size={40} className="text-natural-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black uppercase tracking-tight text-natural-text">学术中场休息</h3>
                <p className="text-natural-secondary italic font-serif">“你已经努力了 25 分钟了，去给自己弄杯咖啡 (Go grab a coffee) 休息一下吧？”</p>
              </div>
              <button
                onClick={() => setShowBreakReminder(false)}
                className="w-full py-4 bg-natural-primary text-white rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-natural-primary/20 active:scale-95 transition-transform"
              >
                好的，马上回来
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Friends Pause Context */}
      {isActive && (
        <div className="text-center pb-4 italic opacity-40 text-xs">
          “去拿杯咖啡休息一下？” — {selectedFriend.name}
        </div>
      )}
    </div>
  );
}
