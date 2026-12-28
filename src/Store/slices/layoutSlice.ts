import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface LayoutState {
    sidebarExpanded: boolean;
}

// Helper to get initial state from localStorage
const getInitialSidebarState = (): boolean => {
    try {
        const savedState = localStorage.getItem('sidebarExpanded');
        if (savedState !== null) {
            return JSON.parse(savedState);
        }
        return true; // Default to expanded
    } catch (error) {
        console.error('Failed to load sidebar state from localStorage', error);
        return true;
    }
};

const initialState: LayoutState = {
    sidebarExpanded: getInitialSidebarState(),
};

const layoutSlice = createSlice({
    name: 'layout',
    initialState,
    reducers: {
        setSidebarExpanded: (state, action: PayloadAction<boolean>) => {
            state.sidebarExpanded = action.payload;
            try {
                localStorage.setItem('sidebarExpanded', JSON.stringify(action.payload));
            } catch (error) {
                console.error('Failed to save sidebar state to localStorage', error);
            }
        },
        toggleSidebar: (state) => {
            state.sidebarExpanded = !state.sidebarExpanded;
            try {
                localStorage.setItem('sidebarExpanded', JSON.stringify(state.sidebarExpanded));
            } catch (error) {
                console.error('Failed to save sidebar state to localStorage', error);
            }
        },
    },
});

export const { setSidebarExpanded, toggleSidebar } = layoutSlice.actions;

export const selectIsSidebarExpanded = (state: { layout: LayoutState }) => state.layout.sidebarExpanded;

export default layoutSlice.reducer;
