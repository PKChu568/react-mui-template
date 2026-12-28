import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type ThemeMode = 'light' | 'dark';

interface ThemeState {
    mode: ThemeMode;
}

const getInitialThemeMode = (): ThemeMode => {
    try {
        const saved = localStorage.getItem('themeMode');
        if (saved === 'light' || saved === 'dark') return saved;
    } catch {
        // ignore localStorage errors
    }
    return 'light';
};

const initialState: ThemeState = {
    mode: getInitialThemeMode(),
};

const themeSlice = createSlice({
    name: 'theme',
    initialState,
    reducers: {
        setThemeMode: (state, action: PayloadAction<ThemeMode>) => {
            state.mode = action.payload;
            try {
                localStorage.setItem('themeMode', action.payload);
            } catch {
                // ignore localStorage errors
            }
        },
        toggleThemeMode: (state) => {
            state.mode = state.mode === 'light' ? 'dark' : 'light';
            try {
                localStorage.setItem('themeMode', state.mode);
            } catch {
                // ignore localStorage errors
            }
        },
    },
});

export const { setThemeMode, toggleThemeMode } = themeSlice.actions;
export default themeSlice.reducer;
