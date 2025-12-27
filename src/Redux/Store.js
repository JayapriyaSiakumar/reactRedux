import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./Features/themeSlice";
import todoReducer from "./Features/todoSlice";

export const Store = configureStore({
  reducer: {
    themes: themeReducer,
    todos: todoReducer,
  },
});
