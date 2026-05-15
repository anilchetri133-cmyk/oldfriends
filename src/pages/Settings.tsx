
import { Moon, Sun, Bell, Volume2, Target, Users, Coffee } from 'lucide-react';
import { UserSettings } from '../hooks/useLocalStorage';

interface SettingsPageProps {
  settings: UserSettings;
  setSettings: (settings: UserSettings) => void;
  onNavigate: (page: any) => void;
}

export default function SettingsPage({ settings, setSettings, onNavigate }: SettingsPageProps) {
  const toggleDarkMode = () => setSettings({ ...settings, darkMode: !settings.darkMode });
  
  return (
    <div className="space-y-8">
      <header className="space-y-1">
        <h1 className="text-3xl font-black tracking-tight text-natural-text uppercase">设置</h1>
        <p className="text-sm italic font-serif text-natural-secondary">“让 Central Perk 更适合你。”</p>
      </header>

      {/* Group: Appearance */}
      <section className="space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-30 px-4 text-natural-text">外观与身临其境</h3>
        <div className="bg-white dark:bg-gray-900 rounded-[32px] overflow-hidden border border-natural-border dark:border-gray-800 divide-y dark:divide-gray-800 shadow-sm">
          <div className="p-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-natural-light dark:bg-gray-800 rounded-2xl text-natural-primary">
                 {settings.darkMode ? <Moon size={20} /> : <Sun size={20} />}
              </div>
              <div>
                <span className="text-sm font-black uppercase tracking-tight">深色模式</span>
                <p className="text-[10px] opacity-50 font-medium">研究生凌晨必备</p>
              </div>
            </div>
            <button 
              onClick={toggleDarkMode}
              className={`w-14 h-7 rounded-full transition-all relative ${settings.darkMode ? 'bg-purple-600' : 'bg-natural-accent'}`}
            >
              <div className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-sm transition-all ${settings.darkMode ? 'left-8' : 'left-1'}`} />
            </button>
          </div>

          <div className="p-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-natural-light dark:bg-gray-800 rounded-2xl text-natural-primary">
                 <Volume2 size={20} />
              </div>
              <span className="text-sm font-black uppercase tracking-tight">咖啡馆音量</span>
            </div>
            <input 
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={settings.bgmVolume}
              onChange={(e) => setSettings({ ...settings, bgmVolume: parseFloat(e.target.value) })}
              className="w-24 accent-natural-primary dark:accent-purple-500"
            />
          </div>
        </div>
      </section>

      {/* Group: Study Focus */}
      <section className="space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-30 px-4 text-natural-text">专注机制</h3>
        <div className="bg-white dark:bg-gray-900 rounded-[32px] overflow-hidden border border-natural-border dark:border-gray-800 divide-y dark:divide-gray-800 shadow-sm">
          <div className="p-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-natural-light dark:bg-gray-800 rounded-2xl text-natural-primary">
                 <Target size={20} />
              </div>
              <div>
                <span className="text-sm font-black uppercase tracking-tight">每日目标时长</span>
                <p className="text-[10px] opacity-50 font-medium">{settings.studyGoalMinutes} 分钟</p>
              </div>
            </div>
            <select 
              value={settings.studyGoalMinutes}
              onChange={(e) => setSettings({ ...settings, studyGoalMinutes: parseInt(e.target.value) })}
              className="bg-transparent text-sm font-black p-2 outline-none appearance-none border border-natural-border rounded-xl px-4"
            >
              <option value="60">1h</option>
              <option value="120">2h</option>
              <option value="180">3h</option>
              <option value="300">5h</option>
            </select>
          </div>

          <div className="p-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-natural-light dark:bg-gray-800 rounded-2xl text-natural-primary">
                 <Bell size={20} />
              </div>
              <span className="text-sm font-black uppercase tracking-tight">角色陪伴弹窗</span>
            </div>
            <button 
              onClick={() => setSettings({ ...settings, remindersEnabled: !settings.remindersEnabled })}
              className={`w-14 h-7 rounded-full transition-all relative ${settings.remindersEnabled ? 'bg-green-500' : 'bg-gray-300'}`}
            >
              <div className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-sm transition-all ${settings.remindersEnabled ? 'left-8' : 'left-1'}`} />
            </button>
          </div>
        </div>
      </section>

      {/* Group: Data */}
      <section className="space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-30 px-4 text-natural-text">数据安全</h3>
        <div className="bg-white dark:bg-gray-900 rounded-[32px] overflow-hidden border border-natural-border dark:border-gray-800 shadow-sm">
          <button 
            onClick={() => confirm('确定要清空所有学习记录吗？') && localStorage.clear()}
            className="w-full p-5 text-left text-xs text-red-500 font-bold uppercase tracking-widest hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors"
          >
            重置所有数据 (RESET APP)
          </button>
        </div>
      </section>

      {/* About */}
      <div className="text-center py-10 space-y-3 opacity-30 grayscale pointer-events-none">
        <div className="flex justify-center gap-4 mb-2">
          <Coffee size={20} />
          <Users size={20} />
        </div>
        <p className="text-[9px] font-black uppercase tracking-[0.4em]">© 1994 - 2026 CENTRAL PERK APP</p>
        <p className="text-[9px] font-serif italic text-natural-text underline decoration-double">做个松弛的研究生</p>
      </div>
    </div>
  );
}
