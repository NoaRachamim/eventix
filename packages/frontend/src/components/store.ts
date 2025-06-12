import { configureStore } from '@reduxjs/toolkit';
import eventReducer from './formSlice'; // הנתיב ל-slice שלך

export const store = configureStore({
  reducer: {
   event:eventReducer,
    // אפשר להוסיף עוד reducers כאן
  },
});

// טיפוס ל-dispatch לשימוש ב-TypeScript
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;