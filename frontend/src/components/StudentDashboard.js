
import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000";

export default function StudentDashboard({ studentId }) {
  const [view, setView] = useState("monitoring"); // monitoring | rating
  const [monitoring, setMonitoring] = useState([]);
  const [lecturers, setLecturers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [selectedLecturer, setSelectedLecturer] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");

  // Load data when view changes
  useEffect(() => {
    if (view === "monitoring") fetchMonitoring();
    if (view === "rating") {
      fetchLecturers();
      fetchCourses();
    }
  }, [view]);

  // --- API calls ---
  const fetchMonitoring = async () => {
    try {
      const res = await axios.get(`${API_URL}/pl/monitoring`);
      setMonitoring(res.data);
    } catch (err) {
      console.error("Error fetching monitoring:", err);
    }
  };

  const fetchLecturers = async () => {
    try {
      const res = await axios.get(`${API_URL}/pl/lecturers`);
      setLecturers(res.data);
    } catch (err) {
      console.error("Error fetching lecturers:", err);
    }
  };

  const fetchCourses = async () => {
    try {
      const res = await axios.get(`${API_URL}/pl/courses`);
      setCourses(res.data);
    } catch (err) {
      console.error("Error fetching courses:", err);
    }
  };

  const submitRating = async () => {
    if (!selectedLecturer || !selectedCourse || rating === 0) {
      setMessage("Please select lecturer, course, and rating");
      return;
    }
    try {
      await axios.post(`${API_URL}/student/rate-lecturer`, {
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
      setMessage("❌ Error submitting rating");
    }
  };

  return (
    <div className="container p-4">
      <h2>Student Dashboard</h2>

      <div className="btn-group mb-4">
        <button
          className="btn btn-outline-primary"
          onClick={() => setView("monitoring")}
        >
          Monitoring
        </button>
        <button
          className="btn btn-outline-primary"
          onClick={() => setView("rating")}
        >
          Rate Lecturer
        </button>
      </div>

      {message && <div className="alert alert-info">{message}</div>}

      {/* Monitoring View */}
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

      {/* Rating View */}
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
  );
}
