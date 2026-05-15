
import { useState, useEffect } from 'react';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  priority: 'easy' | 'thesis' | 'ddl';
  createdAt: number;
}

export interface StudySession {
  id: string;
  startTime: number;
  duration: number; // minutes
  mode: string;
  friendId: string;
}

export interface UserSettings {
  selectedFriendId: string;
  studyGoalMinutes: number;
  darkMode: boolean;
  remindersEnabled: boolean;
  reminderFrequency: 'low' | 'medium' | 'high';
  bgmVolume: number;
}

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((val: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}
