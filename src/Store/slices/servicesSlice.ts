import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface ServicesState {
    favoriteServiceIds: string[];
}

const FAVORITES_STORAGE_KEY = 'favoriteServices';

const loadFavorites = (): string[] => {
    try {
        const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (e) {
        console.error('Failed to load favorites from localStorage', e);
        return [];
    }
};

const initialState: ServicesState = {
    favoriteServiceIds: loadFavorites(),
};

const servicesSlice = createSlice({
    name: 'services',
    initialState,
    reducers: {
        toggleFavorite: (state, action: PayloadAction<string>) => {
            const id = action.payload;
            const index = state.favoriteServiceIds.indexOf(id);
            if (index === -1) {
                state.favoriteServiceIds.push(id);
            } else {
                state.favoriteServiceIds.splice(index, 1);
            }
            // Sync with localStorage
            try {
                localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(state.favoriteServiceIds));
            } catch {
                // ignore
            }
        },
    },
});

export const { toggleFavorite } = servicesSlice.actions;
export default servicesSlice.reducer;
