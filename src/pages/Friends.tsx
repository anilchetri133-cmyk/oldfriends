
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { FRIENDS } from '../constants';
import { UserSettings } from '../hooks/useLocalStorage';

interface FriendsPageProps {
  settings: UserSettings;
  setSettings: (settings: UserSettings) => void;
  onNavigate: (page: any) => void;
}

export default function FriendsPage({ settings, setSettings, onNavigate }: FriendsPageProps) {
  return (
    <div className="space-y-8">
      <header className="space-y-1">
        <h1 className="text-3xl font-black tracking-tight text-natural-text uppercase">寻找伙伴</h1>
        <p className="text-sm italic font-serif text-natural-secondary">“谁今天陪你学习？”</p>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {FRIENDS.map((friend) => (
          <motion.button
            key={friend.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSettings({ ...settings, selectedFriendId: friend.id })}
            className={`relative p-6 rounded-[32px] border-2 transition-all flex items-center gap-6 overflow-hidden ${
              settings.selectedFriendId === friend.id
                ? (settings.darkMode ? 'border-purple-500 bg-purple-900/20 shadow-lg' : 'border-natural-primary bg-white shadow-2xl scale-[1.02]')
                : (settings.darkMode ? 'border-gray-800 bg-gray-900/50' : 'border-natural-border bg-white/50 hover:bg-white hover:border-natural-primary/50 shadow-sm')
            }`}
          >
            {/* Background Accent */}
            <div 
              className="absolute right-0 top-0 w-32 h-full opacity-5" 
              style={{ backgroundColor: friend.themeColor, clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0% 100%)' }}
            />
            
            <div className="text-6xl w-24 h-24 flex items-center justify-center bg-natural-light dark:bg-gray-800 rounded-full shadow-inner z-10 border-4 border-white/50">
              {friend.avatar}
            </div>

            <div className="flex-1 text-left z-10">
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-black uppercase tracking-tight text-natural-text">{friend.name}</h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-natural-light dark:bg-gray-800 font-black uppercase tracking-widest text-natural-secondary">
                  {friend.chineseName}
                </span>
              </div>
              <p className="text-xs font-black uppercase tracking-widest text-natural-text/80 mt-1">{friend.role}</p>
              <p className="text-xs italic font-serif opacity-80 mt-3 leading-relaxed">“{friend.quotes[0]}”</p>
            </div>

            {settings.selectedFriendId === friend.id && (
              <div className="absolute top-6 right-6 text-natural-primary dark:text-purple-400">
                <Check size={28} strokeWidth={4} />
              </div>
            )}
          </motion.button>
        ))}
      </div>

      <div className="p-8 bg-natural-text rounded-[32px] text-center text-white/80 border border-white/10 shadow-lg">
        <p className="text-[10px] font-black uppercase tracking-[0.2em]">不同的伙伴会提供不同的鼓励台词和氛围</p>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] mt-1">在这个平行宇宙中寻找你的 Chosen One</p>
      </div>
    </div>
  );
}
