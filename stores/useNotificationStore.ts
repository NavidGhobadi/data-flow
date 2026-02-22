import { create } from 'zustand';

export interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error';
}

interface NotificationState {
  notifications: Notification[];
  addNotify: (message: string, type: Notification['type']) => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [],
  addNotify: (message, type) => {
    const id = Math.random().toString(36).substring(7);
    set((state) => ({ notifications: [...state.notifications, { id, message, type }] }));
    setTimeout(() => set((state) => ({ 
      notifications: state.notifications.filter(n => n.id !== id) 
    })), 3000);
  },
}));