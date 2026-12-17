import { useSelector } from "react-redux";

import { exportCSV } from "../utils/exportCSV";

function Reports() {
  const records = useSelector(
    (state) => state.attendance.records
  );

  const students = useSelector(
    (state) => state.students.students
  );

  const reports = records.map((record) => {
    const student = students.find(
      (s) => s.id === record.studentId
    );

    return {
      ...record,
      studentName:
        student?.name || record.studentName || "Unknown",
    };
  });

  return (
    <div>
      <h1>Attendance Reports</h1>

      <div className="content-card">
        <div className="report-header">
          <h2>Attendance Records</h2>

          <button onClick={() => exportCSV(reports)}>
            Export CSV
          </button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Student Name</th>
                <th>Subject</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {reports.map((record, index) => (
                <tr key={`${record.studentId}-${record.subject}-${record.date}-${index}`}>
                  <td>{record.studentId}</td>
                  <td>{record.studentName}</td>
                  <td>{record.subject}</td>
                  <td>{record.date}</td>
                  <td>{record.status}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {reports.length === 0 && (
            <p>No attendance records available.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Reports;