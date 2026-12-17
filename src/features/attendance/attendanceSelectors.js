import { createSelector } from "@reduxjs/toolkit";

export const selectAttendance = (state) =>
  state.attendance.records;

export const selectAttendanceSummary = createSelector(
  [selectAttendance],

  (records) => {
    const total = records.length;

    const present = records.filter(
      (r) => r.status === "P"
    ).length;

    const absent = records.filter(
      (r) => r.status === "A"
    ).length;

    const placed = records.filter(
      (r) => r.status === "PL"
    ).length;

    const engagement = records.filter(
      (r) => r.status === "E"
    ).length;

    const attendancePercentage =
      total === 0 ? 0 : (present / total) * 100;

    return {
      total,
      present,
      absent,
      placed,
      engagement,
      attendancePercentage: attendancePercentage.toFixed(2),
    };
  }
);

export const selectLowAttendanceStudents = createSelector(
  [selectAttendance],

  (records) => {
    const studentMap = {};

    records.forEach((record) => {
      if (!studentMap[record.studentId]) {
        studentMap[record.studentId] = {
          total: 0,
          present: 0,
        };
      }

      studentMap[record.studentId].total++;

      if (record.status === "P") {
        studentMap[record.studentId].present++;
      }
    });

    return Object.entries(studentMap)
      .map(([studentId, data]) => ({
        studentId,
        percentage:
          (data.present / data.total) * 100,
      }))
      .filter((student) => student.percentage < 45);
  }
);