import { create } from 'zustand';

interface UserState {
  user: any | null;
  profile: any | null;
  activeChatId: string | null;
  selectedTeacher: any | null;
  setUser: (user: any) => void;
  setProfile: (profile: any) => void;
  setActiveChatId: (id: string | null) => void;
  setSelectedTeacher: (teacher: any | null) => void;
  logout: () => void;
}

export const useStore = create<UserState>((set) => ({
  user: null,
  profile: null,
  activeChatId: null,
  selectedTeacher: null,
  setUser: (user) => set({ user }),
  setProfile: (profile) => set({ profile }),
  setActiveChatId: (activeChatId) => set({ activeChatId }),
  setSelectedTeacher: (selectedTeacher) => set({ selectedTeacher }),
  logout: () => set({ user: null, profile: null, activeChatId: null, selectedTeacher: null }),
}));

interface AppState {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  notifications: any[];
  addNotification: (notif: any) => void;
}

export const useAppStore = create<AppState>((set) => ({
  theme: 'dark',
  setTheme: (theme) => set({ theme }),
  notifications: [],
  addNotification: (notif) => set((state) => ({ notifications: [...state.notifications, notif] })),
}));
