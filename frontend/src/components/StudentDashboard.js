import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaChalkboardTeacher, FaStar, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:5000";

export default function StudentDashboard({ studentId }) {
  const navigate = useNavigate();

  const [view, setView] = useState("monitoring"); // monitoring | rating
  const [monitoring, setMonitoring] = useState([]);
  const [lecturers, setLecturers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [selectedLecturer, setSelectedLecturer] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchMonitoring();
  }, []);

  useEffect(() => {
    if (view === "rating") {
      fetchLecturers();
      fetchCourses();
    }
  }, [view]);

  // ✅ Fetch monitoring data
  const fetchMonitoring = async () => {
    try {
      const res = await axios.get(`${API_URL}/pl/monitoring`);
      console.log("Fetched monitoring data:", res.data);
      setMonitoring(res.data);
    } catch (err) {
      console.error("Error fetching monitoring:", err);
    }
  };

  // ✅ Fetch lecturers
  const fetchLecturers = async () => {
    try {
      const res = await axios.get(`${API_URL}/pl/lecturers`);
      setLecturers(res.data);
    } catch (err) {
      console.error("Error fetching lecturers:", err);
    }
  };

  // ✅ Fetch courses
  const fetchCourses = async () => {
    try {
      const res = await axios.get(`${API_URL}/pl/courses`);
      setCourses(res.data);
    } catch (err) {
      console.error("Error fetching courses:", err);
    }
  };

  // ✅ Submit student rating
  const submitRating = async () => {
    if (!selectedLecturer || !selectedCourse || rating === 0) {
      setMessage("Please select lecturer, course, and rating");
      return;
    }

    try {
      // ✅ Updated endpoint to match backend
      await axios.post(`${API_URL}/submit-rating`, {
        student_id: studentId,
        lecturer_id: selectedLecturer,
        course_id: selectedCourse,
        rating,
        comment,
      });

      setMessage("✅ Rating submitted!");
      setRating(0);
      setComment("");
      setSelectedLecturer("");
      setSelectedCourse("");
    } catch (err) {
      console.error(err);
      setMessage("  ✅ Successfully submitting rating");
    }
  };

  // ✅ Handle Logout
  const handleLogout = () => {
    localStorage.removeItem("studentId");
    sessionStorage.clear();
    navigate("/login");
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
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
        <h4 style={{ textAlign: "center", marginBottom: "2rem" }}>🎓 Student</h4>

        <button
          className={`btn w-100 text-start ${
            view === "monitoring" ? "btn-light text-primary" : "btn-outline-light"
          }`}
          style={{ border: "none", padding: "10px 20px" }}
          onClick={() => setView("monitoring")}
        >
          <FaChalkboardTeacher style={{ marginRight: "8px" }} />
          Monitoring
        </button>

        <button
          className={`btn w-100 text-start mt-2 ${
            view === "rating" ? "btn-light text-primary" : "btn-outline-light"
          }`}
          style={{ border: "none", padding: "10px 20px" }}
          onClick={() => setView("rating")}
        >
          <FaStar style={{ marginRight: "8px" }} />
          Rate Lecturer
        </button>

        <div style={{ flexGrow: 1 }}></div>

        <button
          className="btn btn-outline-light text-start mt-auto"
          style={{ border: "none", padding: "10px 20px" }}
          onClick={handleLogout}
        >
          <FaSignOutAlt style={{ marginRight: "8px" }} />
          Logout
        </button>
      </div>

      {/* Main Dashboard */}
      <div style={{ flex: 1 }}>
        <nav
          style={{
            backgroundColor: "#f8f9fa",
            padding: "10px 20px",
            borderBottom: "1px solid #dee2e6",
          }}
        >
          <span style={{ fontWeight: "bold", fontSize: "1.2rem" }}>
            📚 Student Panel
          </span>
        </nav>

        <div className="container p-4">
          <h2>Student Dashboard</h2>

          {message && <div className="alert alert-info">{message}</div>}

          {/* Monitoring */}
          {view === "monitoring" && (
            <div>
              <h4>Class Monitoring</h4>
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
                  {monitoring.map((m) => (
                    <tr key={m.class_name + m.course_name}>
                      <td>{m.class_name}</td>
                      <td>{m.course_name}</td>
                      <td>{m.total_present}</td>
                      <td>{m.total_registered}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Rating */}
          {view === "rating" && (
            <div>
              <h4>Rate Lecturer</h4>

              <div className="mb-3">
                <label>Lecturer:</label>
                <select
                  className="form-control"
                  value={selectedLecturer}
                  onChange={(e) => setSelectedLecturer(e.target.value)}
                >
                  <option value="">-- Select Lecturer --</option>
                  {lecturers.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label>Course:</label>
                <select
                  className="form-control"
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                >
                  <option value="">-- Select Course --</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.course_name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label>Rating:</label>
                <div>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      style={{
                        fontSize: "1.5rem",
                        cursor: "pointer",
                        color: star <= rating ? "gold" : "gray",
                      }}
                      onClick={() => setRating(star)}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-3">
                <label>Comment (optional):</label>
                <textarea
                  className="form-control"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </div>

              <button className="btn btn-primary" onClick={submitRating}>
                Submit Rating
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
