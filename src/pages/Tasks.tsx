
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Trash2, CheckCircle, Circle, AlertCircle } from 'lucide-react';
import { Task } from '../hooks/useLocalStorage';

interface TasksPageProps {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
  onNavigate: (page: any) => void;
}

export default function TasksPage({ tasks, setTasks, onNavigate }: TasksPageProps) {
  const [inputValue, setInputValue] = useState('');
  const [priority, setPriority] = useState<Task['priority']>('easy');

  const addTask = () => {
    if (!inputValue.trim()) return;
    const newTask: Task = {
      id: Date.now().toString(),
      text: inputValue,
      completed: false,
      priority,
      createdAt: Date.now(),
    };
    setTasks([newTask, ...tasks]);
    setInputValue('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const priorityConfig = {
    easy: { icon: '☕', label: 'Easy', color: 'bg-green-100 text-green-700' },
    thesis: { icon: '📚', label: 'Thesis', color: 'bg-blue-100 text-blue-700' },
    ddl: { icon: '🔥', label: 'DDL', color: 'bg-red-100 text-red-700' },
  };

  return (
    <div className="space-y-8">
      <header className="space-y-1">
        <h1 className="text-3xl font-black tracking-tight text-natural-text uppercase">Monica 为你记下来了</h1>
        <p className="text-sm italic font-serif text-natural-secondary">“我在帮你保持秩序，专心点。”</p>
      </header>

      {/* Add Task Section */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-[32px] shadow-sm border border-natural-border dark:border-gray-800 space-y-5">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
            placeholder="像 Monica 一页洁净的清单..."
            className="flex-1 bg-natural-light dark:bg-gray-800 p-3 rounded-2xl border-none focus:ring-2 focus:ring-natural-primary text-sm placeholder:italic"
          />
          <button 
            onClick={addTask}
            className="w-12 h-12 rounded-full bg-natural-primary dark:bg-purple-600 text-white flex items-center justify-center hover:scale-110 shadow-lg transition-all"
          >
            <Plus size={24} />
          </button>
        </div>

        <div className="flex gap-2">
          {(['easy', 'thesis', 'ddl'] as Task['priority'][]).map((p) => (
            <button
              key={p}
              onClick={() => setPriority(p)}
              className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                priority === p 
                  ? 'bg-natural-text text-white scale-105 shadow-md' 
                  : 'bg-natural-light dark:bg-gray-800 text-natural-muted'
              }`}
            >
              {priorityConfig[p].icon} {priorityConfig[p].label}
            </button>
          ))}
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        <AnimatePresence initial={false}>
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, x: -20 }}
                className={`group flex items-center gap-4 p-5 rounded-[24px] bg-white dark:bg-gray-900 border border-natural-border dark:border-gray-800 shadow-sm transition-all border-l-8 ${
                   task.priority === 'ddl' ? 'border-l-orange-400' : task.priority === 'thesis' ? 'border-l-blue-400' : 'border-l-natural-primary'
                } ${task.completed ? 'opacity-50' : ''}`}
              >
                <button 
                  onClick={() => toggleTask(task.id)}
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    task.completed 
                      ? 'bg-natural-primary border-natural-primary text-white' 
                      : 'border-natural-border hover:border-natural-primary'
                  }`}
                >
                  {task.completed && <CheckCircle size={14} strokeWidth={4} />}
                </button>
                
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-black tracking-tight ${task.completed ? 'line-through opacity-40 italic' : 'text-natural-text'}`}>
                    {task.text}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-[9px] font-black uppercase tracking-[0.15em] px-2 py-0.5 rounded-full ${task.priority === 'ddl' ? 'bg-orange-100 text-orange-600' : task.priority === 'thesis' ? 'bg-blue-100 text-blue-600' : 'bg-natural-light text-natural-primary'}`}>
                      {priorityConfig[task.priority].label}
                    </span>
                    {task.completed && (
                      <span className="text-[9px] font-black uppercase tracking-widest text-natural-muted italic">Accomplished</span>
                    )}
                  </div>
                </div>

                <button 
                  onClick={() => deleteTask(task.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 text-natural-muted hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-xl transition-all"
                >
                  <Trash2 size={18} />
                </button>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-20 opacity-20 select-none grayscale">
              <div className="text-6xl mb-4">📓</div>
              <p className="italic font-bold uppercase tracking-widest text-xs">清单空空如也</p>
            </div>
          )}
        </AnimatePresence>
      </div>

      {tasks.length > 0 && tasks.every(t => t.completed) && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-6 bg-green-50 dark:bg-green-900/20 border-2 border-dashed border-green-200 dark:border-green-800 rounded-3xl text-center"
        >
          <p className="text-green-700 dark:text-green-400 font-bold italic mb-1">“这一集你完成得非常出色！”</p>
          <p className="text-xs opacity-60">所有的任务都已推进了一点。</p>
        </motion.div>
      )}
    </div>
  );
}
