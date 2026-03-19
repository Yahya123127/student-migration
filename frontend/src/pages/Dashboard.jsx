import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getStudents, createStudent } from "../services/studentService";

function Dashboard() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newStudent, setNewStudent] = useState({
    firstName: "",
    lastName: "",
    email: "",
    averageGrade: "",
    address: "",
    department: "Unassigned",
  });

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await getStudents();
        setStudents(data);
      } catch (error) {
        console.error("Failed to fetch students:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const handleAddStudent = async () => {
    if (!newStudent.firstName || !newStudent.lastName || !newStudent.email) {
      alert("Please fill in first name, last name, and email");
      return;
    }

    try {
      const payload = {
        ...newStudent,
        averageGrade:
          newStudent.averageGrade === ""
            ? null
            : Number(newStudent.averageGrade),
      };

      const createdStudent = await createStudent(payload);

      setStudents([createdStudent, ...students]);

      setNewStudent({
        firstName: "",
        lastName: "",
        email: "",
        averageGrade: "",
        address: "",
        department: "Unassigned",
      });
    } catch (error) {
      console.error("Failed to add student:", error);
      console.error("Response data:", error.response?.data);
      console.error("Status:", error.response?.status);
      alert("Failed to add student");
    }
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Student Migration Dashboard</h1>
          <p>Manage students and monitor your system.</p>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Students</h3>
          <p>{students.length}</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2>Add New Student</h2>

          <div className="student-form">
            <input
              type="text"
              placeholder="First name"
              value={newStudent.firstName}
              onChange={(e) =>
                setNewStudent({ ...newStudent, firstName: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="Last name"
              value={newStudent.lastName}
              onChange={(e) =>
                setNewStudent({ ...newStudent, lastName: e.target.value })
              }
            />

            <input
              type="email"
              placeholder="Student email"
              value={newStudent.email}
              onChange={(e) =>
                setNewStudent({ ...newStudent, email: e.target.value })
              }
            />

            <input
              type="number"
              placeholder="Average grade"
              value={newStudent.averageGrade}
              onChange={(e) =>
                setNewStudent({ ...newStudent, averageGrade: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="Address"
              value={newStudent.address}
              onChange={(e) =>
                setNewStudent({ ...newStudent, address: e.target.value })
              }
            />

            <select
              value={newStudent.department}
              onChange={(e) =>
                setNewStudent({ ...newStudent, department: e.target.value })
              }
            >
              <option value="Unassigned">Unassigned</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Electrical Engineering">
                Electrical Engineering
              </option>
              <option value="Mathematics">Mathematics</option>
              <option value="Physics">Physics</option>
            </select>

            <button onClick={handleAddStudent}>Add Student</button>
          </div>
        </div>

        <div className="dashboard-card">
          <h2>Students List</h2>

          {loading ? (
            <p>Loading students...</p>
          ) : students.length === 0 ? (
            <p>No students found.</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Grade</th>
                    <th>Migrated</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student, index) => (
                    <tr key={student._id}>
                      <td>{index + 1}</td>
                      <td>{student.firstName || "-"}</td>
                      <td>{student.lastName || "-"}</td>
                      <td>{student.email || "-"}</td>
                      <td>{student.department || "-"}</td>
                      <td>
                        {student.averageGrade === null ||
                        student.averageGrade === undefined
                          ? "-"
                          : student.averageGrade}
                      </td>
                      <td>{student.migrated ? "Yes" : "No"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;