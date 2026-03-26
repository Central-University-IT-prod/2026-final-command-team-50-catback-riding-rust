// [path]: apps/frontend/src/features/counter/model/store.ts

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface StoreState {
	count: number;
	text: string;
	increment: () => void;
	updateText: (newText: string) => void;
	reset: () => void;
}

export const useStore = create<StoreState>()(
	persist(
		(set) => ({
			count: 0,
			text: 'Старый текст',
			increment: () => set((state) => ({ count: state.count + 1 })),
			updateText: (newText) => set({ text: newText }),
			reset: () => set({ count: 0, text: 'Старый текст' }),
		}),
		{
			name: 'my-app-storage',
			storage: createJSONStorage(() => localStorage),
		},
	),
);

export default useStore;
