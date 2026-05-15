/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Coffee, 
  Clock, 
  CheckSquare, 
  Calendar as CalendarIcon, 
  Users, 
  BarChart2, 
  Settings as SettingsIcon,
  Moon,
  Sun
} from 'lucide-react';
import { useLocalStorage, Task, StudySession, UserSettings } from './hooks/useLocalStorage';
import { FRIENDS, STUDY_MODES } from './constants';

// Pages (to be implemented)
import Dashboard from './pages/Dashboard';
import StudyRoom from './pages/StudyRoom';
import TasksPage from './pages/Tasks';
import CalendarPage from './pages/Calendar';
import FriendsPage from './pages/Friends';
import StatsPage from './pages/Stats';
import SettingsPage from './pages/Settings';

export type Page = 'dashboard' | 'timer' | 'tasks' | 'calendar' | 'friends' | 'stats' | 'settings';

export default function App() {
  const [activePage, setActivePage] = useState<Page>('dashboard');
  
  // Persistence
  const [tasks, setTasks] = useLocalStorage<Task[]>('friends_tasks', []);
  const [sessions, setSessions] = useLocalStorage<StudySession[]>('friends_sessions', []);
  const [settings, setSettings] = useLocalStorage<UserSettings>('friends_settings', {
    selectedFriendId: 'ross',
    studyGoalMinutes: 120,
    darkMode: false,
    remindersEnabled: true,
    reminderFrequency: 'medium',
    bgmVolume: 0.5,
  });

  const selectedFriend = FRIENDS.find(f => f.id === settings.selectedFriendId) || FRIENDS[0];

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <Dashboard tasks={tasks} sessions={sessions} settings={settings} onNavigate={setActivePage} selectedFriend={selectedFriend} />;
      case 'timer': return <StudyRoom sessions={sessions} setSessions={setSessions} settings={settings} onNavigate={setActivePage} selectedFriend={selectedFriend} />;
      case 'tasks': return <TasksPage tasks={tasks} setTasks={setTasks} onNavigate={setActivePage} />;
      case 'calendar': return <CalendarPage sessions={sessions} onNavigate={setActivePage} />;
      case 'friends': return <FriendsPage settings={settings} setSettings={setSettings} onNavigate={setActivePage} />;
      case 'stats': return <StatsPage sessions={sessions} settings={settings} onNavigate={setActivePage} />;
      case 'settings': return <SettingsPage settings={settings} setSettings={setSettings} onNavigate={setActivePage} />;
      default: return <Dashboard tasks={tasks} sessions={sessions} settings={settings} onNavigate={setActivePage} selectedFriend={selectedFriend} />;
    }
  };

  const navItems = [
    { id: 'dashboard', icon: Coffee, label: 'Central Perk' },
    { id: 'tasks', icon: CheckSquare, label: '今日任务' },
    { id: 'calendar', icon: CalendarIcon, label: '打卡日历' },
    { id: 'friends', icon: Users, label: '寻找伙伴' },
    { id: 'stats', icon: BarChart2, label: '学习统计' },
    { id: 'settings', icon: SettingsIcon, label: '设置' },
  ];

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${settings.darkMode ? 'bg-[#1a1a1a] text-gray-200' : 'bg-natural-base text-natural-text'}`}>
      <main className="max-w-md mx-auto min-h-screen flex flex-col relative pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="flex-1 p-6"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>

        {/* Global Floating Action for Timer */}
        {activePage !== 'timer' && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setActivePage('timer')}
            className={`fixed bottom-28 right-8 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center text-white transition-all z-20 ${settings.darkMode ? 'bg-purple-600' : 'bg-natural-primary shadow-natural-primary/30'}`}
          >
            <Clock size={32} />
          </motion.button>
        )}

        {/* Bottom Navigation */}
        <nav className={`fixed bottom-0 left-0 right-0 max-w-md mx-auto border-t shadow-2xl backdrop-blur-md px-2 py-3 flex justify-around items-center z-50 transition-colors ${settings.darkMode ? 'bg-black/80 border-gray-800' : 'bg-natural-primary text-white border-white/10'}`}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id as Page)}
              className={`flex flex-col items-center gap-1 transition-all ${
                activePage === item.id 
                  ? (settings.darkMode ? 'text-purple-400 font-bold' : 'text-natural-accent font-bold scale-110') 
                  : (settings.darkMode ? 'text-gray-600' : 'text-white/60')
              }`}
            >
              <item.icon size={activePage === item.id ? 24 : 20} strokeWidth={activePage === item.id ? 2.5 : 2} />
              <span className="text-[10px] sm:text-xs">{item.label}</span>
            </button>
          ))}
        </nav>
      </main>

      {/* Global Theme Toggle (for demo purposes) */}
      <button 
        onClick={() => setSettings(s => ({ ...s, darkMode: !s.darkMode }))}
        className="fixed top-6 right-6 p-2 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 z-50 shadow-md"
      >
        {settings.darkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </div>
  );
}
