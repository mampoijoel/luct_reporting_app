import React, { useState, useEffect } from "react";
import LecturerForm from "./LecturerForm";
import ReportTable from "./ReportTable";
import { useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";



export default function LecturerDashboard({ lecturerName }) {
  const [view, setView] = useState("form");
  const [classes, setClasses] = useState([]);
  const [monitoring, setMonitoring] = useState([]);
  const [rating, setRating] = useState([]);
  const navigate = useNavigate();


  useEffect(() => {
    if (view === "classes") fetchClasses();
    if (view === "monitoring") fetchMonitoring();
    if (view === "rating") fetchRating();
  }, [view]);

  // ✅ Fetch Classes
  const fetchClasses = async () => {
  try {
    const res = await fetch(
      `http://localhost:5000/lecturer-classes/(lecturerName)`
    );

    const data = await res.json();
    console.log("Classes data:", data);
    console.log("Lecturer name sent to backend:", lecturerName);
  } catch (err) {
    console.error(err);
  }
};



    

  // ✅ Fetch Monitoring
  const fetchMonitoring = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/lecturer-monitoring/${encodeURIComponent(lecturerName)}`
      );
      const data = await res.json();
      console.log("Monitoring data:", data);
      setMonitoring(Array.isArray(data) ? data : data.monitoring || []);
    } catch (err) {
      console.error(err);
      setMonitoring([]);
    }
  };

  // ✅ Fetch Rating
  const fetchRating = async () => {
    try {
      const res = await fetch("http://localhost:5000/pl/rating");
      const data = await res.json();
      console.log("Rating data:", data);
      setRating(Array.isArray(data) ? data : data.rating || []);
    } catch (err) {
      console.error(err);
      setRating([]);
    }
  };

  // ✅ Handle radio selection for rating
  const handleStatusChange = (studentId, status) => {
    setRating((prev) =>
      prev.map((s) =>
        s.student_id === studentId ? { ...s, selectedStatus: status } : s
      )
    );
  };

  // ✅ Handle save
  const handleSaveStatus = async () => {
    try {
      const payload = rating.map((s) => ({
        student_id: s.student_id,
        status: s.selectedStatus || "Other",
      }));

      const res = await fetch("http://localhost:5000/submit-rating", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      alert(data.message || "✅ Status saved successfully!");
    } catch (err) {
      console.error(err);
      alert("❌ Error saving status");
    }
  };
  
  // ✅ Handle Logout
  const handleLogout = () => {
  // Remove any stored user data (like student ID or token)
  localStorage.removeItem("studentId"); // if you're storing it
  sessionStorage.clear(); // optional

  // Redirect to login
  navigate("/login");
};


  return (
  <div style={{ display: "flex", minHeight: "100vh" }}>
    {/* 🧭 Sidebar Section */}
    <div
      style={{
        width: "230px",
        background: "#0d6efd",
        color: "white",
        display: "flex",
        flexDirection: "column",
        padding: "20px 0",
      }}
    >
      <h4 className="text-center">Lecturer Panel</h4>

      <div style={{ flex: 1 }}>
        <ul className="nav flex-column mt-4">
          <li className="nav-item">
            <button className="btn btn-link text-white" onClick={() => setView("form")}>
              Submit Report
            </button>
          </li>
          <li className="nav-item">
            <button className="btn btn-link text-white" onClick={() => setView("reports")}>
              View Reports
            </button>
          </li>
          <li className="nav-item">
            <button className="btn btn-link text-white" onClick={() => setView("classes")}>
              Classes
            </button>
          </li>
          <li className="nav-item">
            <button className="btn btn-link text-white" onClick={() => setView("monitoring")}>
              Monitoring
            </button>
          </li>
          <li className="nav-item">
            <button className="btn btn-link text-white" onClick={() => setView("rating")}>
              Rating
            </button>
          </li>
        </ul>
      </div>

      {/* 🔓 Logout Button at Bottom */}
      <button
        className="btn btn-outline-light text-start mt-auto"
        style={{ border: "none", padding: "10px 20px" }}
        onClick={handleLogout}
      >
        <FaSignOutAlt style={{ marginRight: "8px" }} />
        Logout
      </button>
    </div>

    {/* 📋 Main Content */}
    <div className="flex-grow-1">
      {/* Navbar */}
      <nav className="navbar navbar-expand navbar-light bg-primary shadow-sm px-4">
        <span className="navbar-brand mb-0 h5 text-white">Lecturer Dashboard</span>
      </nav>

      {/* Dashboard Content */}
      <div className="container p-4">
        {view === "form" && <LecturerForm />}
        {view === "reports" && <ReportTable />}

        {view === "classes" && (
          <div>
            <h4>Classes</h4>
            {Array.isArray(classes) && classes.length > 0 ? (
              <ul>
                {classes.map((c, i) => (
                  <li key={i}>
                    {c.class_name} - {c.course_name} @ {c.lecture_time} ({c.venue})
                  </li>
                ))}
              </ul>
            ) : (
              <p>No classes found.</p>
            )}
          </div>
        )}

        {view === "monitoring" && (
          <div>
            <h4>Monitoring</h4>
            {Array.isArray(monitoring) && monitoring.length > 0 ? (
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Class</th>
                    <th>Course</th>
                    <th>Students Present</th>
                    <th>Total Registered</th>
                  </tr>
                </thead>
                <tbody>
                  {monitoring.map((m, i) => (
                    <tr key={i}>
                      <td>{m.class_name}</td>
                      <td>{m.course_name}</td>
                      <td>{m.total_present}</td>
                      <td>{m.total_students}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No monitoring data found.</p>
            )}
          </div>
        )}

        {view === "rating" && (
          <div>
            <h4>Rating</h4>
            {Array.isArray(rating) && rating.length > 0 ? (
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Student Name</th>
                    <th>Email</th>
                    <th>Active</th>
                    <th>Lazy</th>
                    <th>Other</th>
                  </tr>
                </thead>
                <tbody>
                  {rating.map((r) => (
                    <tr key={r.student_id}>
                      <td>{r.student_name}</td>
                      <td>{r.email}</td>
                      {["Active", "Lazy", "Other"].map((option) => (
                        <td key={option}>
                          <input
                            type="radio"
                            name={`status-${r.student_id}`}
                            checked={r.selectedStatus === option}
                            onChange={() => handleStatusChange(r.student_id, option)}
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No rating data found.</p>
            )}
            <button className="btn btn-success mt-3" onClick={handleSaveStatus}>
              Save Status
            </button>
          </div>
        )}
      </div>
    </div>
  </div>
)};
