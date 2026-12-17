import { createSelector } from "@reduxjs/toolkit";

export const selectStudents = (state) =>
  state.students.students;

export const selectStudentCount = createSelector(
  [selectStudents],
  (students) => students.length
);

export const selectStudentById = (id) =>
  createSelector(
    [selectStudents],
    (students) =>
      students.find((student) => student.id === id)
  );

export const selectFilteredStudents = createSelector(
  [
    selectStudents,
    (state) => state.filters.search,
    (state) => state.filters.department,
    (state) => state.filters.semester,
    (state) => state.filters.section,
  ],

  (students, search, department, semester, section) => {
    return students.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.id.toLowerCase().includes(search.toLowerCase());

      const matchesDepartment =
        !department || student.department === department;

      const matchesSemester =
        !semester || student.semester === semester;

      const matchesSection =
        !section || student.section === section;

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesSemester &&
        matchesSection
      );
    });
  }
);