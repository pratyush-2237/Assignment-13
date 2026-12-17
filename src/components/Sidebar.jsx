import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  FileBarChart,
  GraduationCap,
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">
        <GraduationCap size={28} />
        Attendify
      </h2>

      <p className="menu-title">MAIN MENU</p>

      <NavLink to="/" end>
        <LayoutDashboard size={19} />
        Dashboard
      </NavLink>

      <NavLink to="/students">
        <Users size={19} />
        Students
      </NavLink>

      <NavLink to="/attendance">
        <ClipboardCheck size={19} />
        Attendance
      </NavLink>

      <NavLink to="/reports">
        <FileBarChart size={19} />
        Reports
      </NavLink>
    </aside>
  );
}

export default Sidebar;