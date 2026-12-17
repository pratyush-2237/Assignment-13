import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const saveAttendance = createAsyncThunk(
  "attendance/saveAttendance",
  async (records) => {
    await new Promise((resolve) => setTimeout(resolve, 500));

    return records;
  }
);

const attendanceSlice = createSlice({
  name: "attendance",

  initialState: {
    records: [],
    loading: false,
    error: null,
  },

  reducers: {
    markAttendance: (state, action) => {
      const newRecord = action.payload;

      const existingIndex = state.records.findIndex(
        (record) =>
          record.studentId === newRecord.studentId &&
          record.subject === newRecord.subject &&
          record.date === newRecord.date
      );

      if (existingIndex !== -1) {
        state.records[existingIndex] = newRecord;
      } else {
        state.records.push(newRecord);
      }
    },

    updateAttendance: (state, action) => {
      const { studentId, subject, date, status } = action.payload;

      const record = state.records.find(
        (item) =>
          item.studentId === studentId &&
          item.subject === subject &&
          item.date === date
      );

      if (record) {
        record.status = status;
      }
    },

    clearAttendance: (state) => {
      state.records = [];
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(saveAttendance.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(saveAttendance.fulfilled, (state, action) => {
        state.loading = false;

        action.payload.forEach((newRecord) => {
          const index = state.records.findIndex(
            (record) =>
              record.studentId === newRecord.studentId &&
              record.subject === newRecord.subject &&
              record.date === newRecord.date
          );

          if (index !== -1) {
            state.records[index] = newRecord;
          } else {
            state.records.push(newRecord);
          }
        });
      })

      .addCase(saveAttendance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const {
  markAttendance,
  updateAttendance,
  clearAttendance,
} = attendanceSlice.actions;

export default attendanceSlice.reducer;