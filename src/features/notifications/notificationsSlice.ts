import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AppNotification } from '@/types';

interface NotificationsState {
  items: AppNotification[];
}

// Seeded notifications so the notification center has content on first load.
const seed: AppNotification[] = [
  { id: 'n1', title: 'New policy issued', body: 'POL-20260612-A1 activated for Anan Srisuk.', level: 'success', read: false, createdAt: '2026-06-12T09:14:00Z' },
  { id: 'n2', title: 'Incentive target updated', body: 'Q2 incentive threshold raised by 5%.', level: 'info', read: false, createdAt: '2026-06-11T15:02:00Z' },
  { id: 'n3', title: 'Renewal due', body: '12 policies are due for renewal this week.', level: 'warning', read: true, createdAt: '2026-06-10T08:30:00Z' },
];

const initialState: NotificationsState = { items: seed };

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    markRead(state, action: PayloadAction<string>) {
      const item = state.items.find((n) => n.id === action.payload);
      if (item) item.read = true;
    },
    markAllRead(state) {
      state.items.forEach((n) => { n.read = true; });
    },
    pushNotification(state, action: PayloadAction<AppNotification>) {
      state.items.unshift(action.payload);
    },
  },
});

export const { markRead, markAllRead, pushNotification } = notificationsSlice.actions;
export default notificationsSlice.reducer;
