import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Route, Routes } from "react-router-dom";

import { fetchStudents } from "./features/students/studentSlice";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Attendance from "./pages/Attendance";
import Reports from "./pages/Reports";

function AppContent() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchStudents());
  }, [dispatch]);

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
  <Navbar />

  <Routes>
    <Route path="/" element={<Dashboard />} />
    <Route path="/students" element={<Students />} />
    <Route path="/attendance" element={<Attendance />} />
    <Route path="/reports" element={<Reports />} />
  </Routes>
</main>
    </div>
  );
}

export default AppContent;