import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface LayoutState {
    sidebarExpanded: boolean;
    supportCardVisible: boolean;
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

const getInitialSupportCardState = (): boolean => {
    try {
        const savedState = localStorage.getItem('supportCardVisible');
        if (savedState !== null) {
            return JSON.parse(savedState);
        }
        return true; // Default to visible
    } catch (error) {
        console.error('Failed to load support card state from localStorage', error);
        return true;
    }
};

const initialState: LayoutState = {
    sidebarExpanded: getInitialSidebarState(),
    supportCardVisible: getInitialSupportCardState(),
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
        setSupportCardVisible: (state, action: PayloadAction<boolean>) => {
            state.supportCardVisible = action.payload;
            try {
                localStorage.setItem('supportCardVisible', JSON.stringify(action.payload));
            } catch (error) {
                console.error('Failed to save support card state to localStorage', error);
            }
        },
    },
});

export const { setSidebarExpanded, toggleSidebar, setSupportCardVisible } = layoutSlice.actions;

export const selectIsSidebarExpanded = (state: { layout: LayoutState }) => state.layout.sidebarExpanded;
export const selectIsSupportCardVisible = (state: { layout: LayoutState }) => state.layout.supportCardVisible;

export default layoutSlice.reducer;
