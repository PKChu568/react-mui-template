import { configureStore } from '@reduxjs/toolkit';
import layoutReducer from './slices/layoutSlice';
import servicesReducer from './slices/servicesSlice';
import themeReducer from './slices/themeSlice';
import { api } from '@/Services/Functions/BaseApi';

export const store = configureStore({
  reducer: {
    layout: layoutReducer,
    services: servicesReducer,
    theme: themeReducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
