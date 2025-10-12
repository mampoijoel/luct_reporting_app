
import React, { useState, useEffect } from "react";
import LecturerForm from "./LecturerForm";
import ReportTable from "./ReportTable";

export default function LecturerDashboard({ lecturerName }) {
  const [view, setView] = useState("form");
  const [classes, setClasses] = useState([]);
  const [monitoring, setMonitoring] = useState([]);
  const [rating, setRating] = useState([]);

  useEffect(() => {
    if (view === "classes") fetchClasses();
    if (view === "monitoring") fetchMonitoring();
    if (view === "rating") fetchRating();
  }, [view]);

  const fetchClasses = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/lecturer-classes/${encodeURIComponent(lecturerName)}`
      );
      const data = await res.json();
       console.log("Classes data:", data);
      setClasses(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMonitoring = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/lecturer-monitoring/${encodeURIComponent(lecturerName)}`
      );
      const data = await res.json();
       console.log("Monitoring data:", data);
      setMonitoring(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchRating = async () => {
    try {
      const res = await fetch("http://localhost:5000/pl/rating"); // fetch all students
      const data = await res.json();
      setRating(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusChange = (studentId, status) => {
    setRating((prev) =>
      prev.map((s) =>
        s.student_id === studentId ? { ...s, selectedStatus: status } : s
      )
    );
  };

  // ✅ Save Status button handler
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

  return (
    <div className="container p-4">
      <h2>Lecturer Dashboard</h2>
      <div className="btn-group mb-4">
        <button className="btn btn-outline-primary" onClick={() => setView("form")}>
          Submit Report
        </button>
        <button className="btn btn-outline-primary" onClick={() => setView("reports")}>
          View Reports
        </button>
        <button className="btn btn-outline-primary" onClick={() => setView("classes")}>
          Classes
        </button>
        <button className="btn btn-outline-primary" onClick={() => setView("monitoring")}>
          Monitoring
        </button>
        <button className="btn btn-outline-primary" onClick={() => setView("rating")}>
          Rating
        </button>
      </div>

      <div>
        {view === "form" && <LecturerForm />}
        {view === "reports" && <ReportTable />}
        {view === "classes" && (
          <div>
            <h4>Classes</h4>
            <ul>
              {classes.map((c, i) => (
                <li key={i}>
                  {c.class_name} - {c.course_name} @ {c.lecture_time} ({c.venue})
                </li>
              ))}
            </ul>
          </div>
        )}
        {view === "monitoring" && (
          <div>
            <h4>Monitoring</h4>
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
          </div>
        )}
        {view === "rating" && (
          <div>
            <h4>Rating</h4>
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
                    {r.statusOptions.map((option) => (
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
            <button className="btn btn-success mt-3" onClick={handleSaveStatus}>
              Save Status
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
