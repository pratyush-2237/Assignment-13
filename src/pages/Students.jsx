import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  addStudent,
  updateStudent,
  deleteStudent,
} from "../features/students/studentSlice";

import {
  selectFilteredStudents,
} from "../features/students/studentSelectors";

import {
  setSearch,
  setDepartment,
  setSemester,
  setSection,
} from "../features/filters/filterSlice";

function Students() {
  const dispatch = useDispatch();

  const students = useSelector(selectFilteredStudents);

  const filters = useSelector((state) => state.filters);

  const [form, setForm] = useState({
    id: "",
    name: "",
    department: "BCA",
    semester: "6",
    section: "A",
    email: "",
  });

  const [editing, setEditing] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.id || !form.name || !form.email) {
      alert("Please fill all required fields.");
      return;
    }

    if (editing) {
      dispatch(updateStudent(form));
    } else {
      const exists = students.some(
        (student) => student.id === form.id
      );

      if (exists) {
        alert("Student ID already exists.");
        return;
      }

      dispatch(addStudent(form));
    }

    setEditing(false);

    setForm({
      id: "",
      name: "",
      department: "BCA",
      semester: "6",
      section: "A",
      email: "",
    });
  };

  const editStudent = (student) => {
    setForm(student);
    setEditing(true);
  };

  return (
    <div>
      <h1>Student Management</h1>

      <div className="content-card">
        <h2>{editing ? "Edit Student" : "Add Student"}</h2>

        <form onSubmit={handleSubmit} className="student-form">
          <input
            placeholder="Student ID"
            value={form.id}
            disabled={editing}
            onChange={(e) =>
              setForm({ ...form, id: e.target.value })
            }
          />

          <input
            placeholder="Student Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <select
            value={form.department}
            onChange={(e) =>
              setForm({ ...form, department: e.target.value })
            }
          >
            <option>BCA</option>
            <option>BBA</option>
            <option>BTech</option>
            <option>MCA</option>
          </select>

          <select
            value={form.semester}
            onChange={(e) =>
              setForm({ ...form, semester: e.target.value })
            }
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
              <option key={s} value={String(s)}>
                Semester {s}
              </option>
            ))}
          </select>

          <select
            value={form.section}
            onChange={(e) =>
              setForm({ ...form, section: e.target.value })
            }
          >
            <option>A</option>
            <option>B</option>
            <option>C</option>
          </select>

          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <button type="submit">
            {editing ? "Update Student" : "Add Student"}
          </button>
        </form>
      </div>

      <div className="content-card">
        <h2>Student Records</h2>

        <div className="filters">
          <input
            placeholder="Search ID or Name"
            value={filters.search}
            onChange={(e) =>
              dispatch(setSearch(e.target.value))
            }
          />

          <select
            value={filters.department}
            onChange={(e) =>
              dispatch(setDepartment(e.target.value))
            }
          >
            <option value="">All Departments</option>
            <option>BCA</option>
            <option>BBA</option>
            <option>BTech</option>
            <option>MCA</option>
          </select>

          <select
            value={filters.semester}
            onChange={(e) =>
              dispatch(setSemester(e.target.value))
            }
          >
            <option value="">All Semesters</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
              <option key={s} value={String(s)}>
                Semester {s}
              </option>
            ))}
          </select>

          <select
            value={filters.section}
            onChange={(e) =>
              dispatch(setSection(e.target.value))
            }
          >
            <option value="">All Sections</option>
            <option>A</option>
            <option>B</option>
            <option>C</option>
          </select>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Semester</th>
                <th>Section</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.department}</td>
                  <td>{student.semester}</td>
                  <td>{student.section}</td>
                  <td>{student.email}</td>

                  <td>
                    <button
                      onClick={() => editStudent(student)}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        dispatch(deleteStudent(student.id))
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {students.length === 0 && (
            <p>No students found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Students;