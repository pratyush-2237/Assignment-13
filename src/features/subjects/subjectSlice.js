import { createSlice } from "@reduxjs/toolkit";

const subjectSlice = createSlice({
  name: "subjects",

  initialState: {
    subjects: [
      "React JS",
      "Python",
      "Artificial Intelligence",
      "Database Management",
      "Computer Networks",
    ],
  },

  reducers: {
    addSubject: (state, action) => {
      if (!state.subjects.includes(action.payload)) {
        state.subjects.push(action.payload);
      }
    },

    deleteSubject: (state, action) => {
      state.subjects = state.subjects.filter(
        (subject) => subject !== action.payload
      );
    },
  },
});

export const {
  addSubject,
  deleteSubject,
} = subjectSlice.actions;

export default subjectSlice.reducer;