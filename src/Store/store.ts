import { configureStore, isPlain } from '@reduxjs/toolkit';
import layoutReducer from './slices/layoutSlice';
import themeReducer from './slices/themeSlice';
import { api } from '@/Services/Functions/BaseApi';

export const store = configureStore({
  reducer: {
    layout: layoutReducer,
    theme: themeReducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // The API cache holds the profile picture as a Blob
      serializableCheck: { isSerializable: (value: unknown) => value instanceof Blob || isPlain(value) },
    }).concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
