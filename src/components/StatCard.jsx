import { Users, UserCheck, UserX, Briefcase, CalendarCheck, TrendingUp } from "lucide-react";

function StatCard({ title, value }) {
  const icons = {
    "Total Students": <Users />,
    Present: <UserCheck />,
    Absent: <UserX />,
    "Internship Placed": <Briefcase />,
    "Official Engagement": <CalendarCheck />,
    Attendance: <TrendingUp />,
  };

  return (
    <div className="stat-card">
      <div className="stat-info">
        <p>{title}</p>
        <h2>{value}</h2>
      </div>

      <div className="stat-icon">
        {icons[title]}
      </div>
    </div>
  );
}

export default StatCard;