import { useSelector } from "react-redux";

import {
  selectStudentCount,
} from "../features/students/studentSelectors";

import {
  selectAttendanceSummary,
  selectLowAttendanceStudents,
} from "../features/attendance/attendanceSelectors";

import AttendanceChart from "../components/AttendanceChart";
import StatCard from "../components/StatCard";

function Dashboard() {
  const studentCount = useSelector(selectStudentCount);

  const summary = useSelector(selectAttendanceSummary);

  const lowAttendance = useSelector(
    selectLowAttendanceStudents
  );

  const cards = [
    { title: "Total Students", value: studentCount },
    { title: "Present", value: summary.present },
    { title: "Absent", value: summary.absent },
    { title: "Internship Placed", value: summary.placed },
    { title: "Official Engagement", value: summary.engagement },
    {
      title: "Attendance",
      value: `${summary.attendancePercentage}%`,
    },
  ];

  return (
    <div>
      <h1>Dashboard</h1>

      <p className="subtitle">
        Student Attendance Management System
      </p>

      <div className="stats-grid">
  {cards.map((card) => (
    <StatCard
      key={card.title}
      title={card.title}
      value={card.value}
    />
  ))}
</div>

      <div className="content-card">
        <h2>Attendance Overview</h2>
        <AttendanceChart summary={summary} />
      </div>

      <div className="content-card">
        <h2>Low Attendance Students</h2>

        {lowAttendance.length === 0 ? (
          <p>No students below 45% attendance.</p>
        ) : (
          lowAttendance.map((student) => (
            <p key={student.studentId}>
              Student ID: {student.studentId} —{" "}
              {student.percentage.toFixed(2)}%
            </p>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;