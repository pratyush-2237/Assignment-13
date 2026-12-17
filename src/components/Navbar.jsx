import { Bell, Search, UserCircle } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div>
          <h2>Student Attendance System</h2>
          <p>Manage students and attendance efficiently</p>
        </div>
      </div>

      <div className="navbar-right">
        <div className="navbar-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search..."
          />
        </div>

        <button className="notification-btn">
          <Bell size={20} />
        </button>

        <div className="profile">
          <UserCircle size={30} />
          <div>
            <h4>Admin</h4>
            <span>Administrator</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;