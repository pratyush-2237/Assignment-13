import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",
  async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));

    return [
      {
        id: "101",
        name: "Rahul Roy",
        department: "BCA",
        semester: "6",
        section: "A",
        email: "rahul@gmail.com",
      },
      {
        id: "102",
        name: "Priya Sharma",
        department: "BCA",
        semester: "6",
        section: "A",
        email: "priya@gmail.com",
      },
      {
        id: "103",
        name: "Amit Das",
        department: "BCA",
        semester: "5",
        section: "B",
        email: "amit@gmail.com",
      },
    ];
  }
);

const studentSlice = createSlice({
  name: "students",

  initialState: {
    students: [],
    loading: false,
    error: null,
  },

  reducers: {
    addStudent: (state, action) => {
      state.students.push(action.payload);
    },

    updateStudent: (state, action) => {
      const index = state.students.findIndex(
        (student) => student.id === action.payload.id
      );

      if (index !== -1) {
        state.students[index] = action.payload;
      }
    },

    deleteStudent: (state, action) => {
      state.students = state.students.filter(
        (student) => student.id !== action.payload
      );
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false;

        if (state.students.length === 0) {
          state.students = action.payload;
        }
      })

      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const {
  addStudent,
  updateStudent,
  deleteStudent,
} = studentSlice.actions;

export default studentSlice.reducer;