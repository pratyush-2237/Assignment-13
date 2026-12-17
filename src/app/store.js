import { configureStore } from "@reduxjs/toolkit";

import studentReducer from "../features/students/studentSlice";
import attendanceReducer from "../features/attendance/attendanceSlice";
import filterReducer from "../features/filters/filterSlice";
import subjectReducer from "../features/subjects/subjectSlice";

import loggerMiddleware from "./loggerMiddleware";

const loadState = () => {
  try {
    const savedState = localStorage.getItem("attendanceApp");

    return savedState ? JSON.parse(savedState) : undefined;
  } catch {
    return undefined;
  }
};

export const store = configureStore({
  reducer: {
    students: studentReducer,
    attendance: attendanceReducer,
    filters: filterReducer,
    subjects: subjectReducer,
  },

  preloadedState: loadState(),

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});

store.subscribe(() => {
  localStorage.setItem(
    "attendanceApp",
    JSON.stringify(store.getState())
  );
});