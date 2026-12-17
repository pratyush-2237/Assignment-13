import { useDispatch, useSelector } from "react-redux";

import { useState } from "react";

import { saveAttendance } from "../features/attendance/attendanceSlice";

function Attendance() {
  const dispatch = useDispatch();

  const students = useSelector(
    (state) => state.students.students
  );

  const subjects = useSelector(
    (state) => state.subjects.subjects
  );

  const attendance = useSelector(
    (state) => state.attendance
  );

  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [subject, setSubject] = useState("");

  const [semester, setSemester] = useState("6");

  const [section, setSection] = useState("A");

  const [selected, setSelected] = useState({});

  const filteredStudents = students.filter(
    (student) =>
      student.semester === semester &&
      student.section === section
  );

  const handleSave = () => {
    if (!subject) {
      alert("Please select a subject.");
      return;
    }

    const records = filteredStudents
      .filter((student) => selected[student.id])
      .map((student) => ({
        studentId: student.id,
        studentName: student.name,
        subject,
        date,
        status: selected[student.id],
      }));

    if (records.length === 0) {
      alert("Please mark attendance first.");
      return;
    }

    dispatch(saveAttendance(records));
  };

  return (
    <div>
      <h1>Attendance Management</h1>

      <div className="content-card">
        <div className="filters">
          <div>
            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div>
            <label>Subject</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            >
              <option value="">Select Subject</option>

              {subjects.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div>
            <label>Semester</label>
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                <option key={s} value={String(s)}>
                  Semester {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Section</label>
            <select
              value={section}
              onChange={(e) => setSection(e.target.value)}
            >
              <option>A</option>
              <option>B</option>
              <option>C</option>
            </select>
          </div>
        </div>

        <h2>Student Attendance</h2>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Attendance Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>

                  <td>
                    <select
                      value={selected[student.id] || ""}
                      onChange={(e) =>
                        setSelected({
                          ...selected,
                          [student.id]: e.target.value,
                        })
                      }
                    >
                      <option value="">Select</option>
                      <option value="P">Present (P)</option>
                      <option value="A">Absent (A)</option>
                      <option value="PL">
                        Internship Placed (PL)
                      </option>
                      <option value="E">
                        Official Engagement (E)
                      </option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button
          onClick={handleSave}
          disabled={attendance.loading}
        >
          {attendance.loading ? "Saving..." : "Save Attendance"}
        </button>

        {attendance.error && (
          <p className="error">{attendance.error}</p>
        )}

        <p>
          {attendance.records.length} attendance records saved.
        </p>
      </div>
    </div>
  );
}

export default Attendance;