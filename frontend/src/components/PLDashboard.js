// // src/components/PLDashboard.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";


const API_URL = "http://localhost:5000";

export default function PLDashboard() {
  const [view, setView] = useState("courses"); // courses | reports | monitoring | classes | lecturers | rating
  const [courses, setCourses] = useState([]);
  const [lecturers, setLecturers] = useState([]);
  const [reports, setReports] = useState([]);
  const [monitoring, setMonitoring] = useState([]);
  const [classes, setClasses] = useState([]);
  const [rating, setRating] = useState([]);

  const [newCourse, setNewCourse] = useState({ course_name: "", course_code: "" });
  const [assignCourse, setAssignCourse] = useState({ course_id: "", lecturer_id: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();


  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (view === "courses") fetchCourses();
    if (view === "lecturers") fetchLecturers();
    if (view === "reports") fetchReports();
    if (view === "monitoring") fetchMonitoring();
    if (view === "classes") fetchClasses();
    if (view === "rating") fetchRating();
  }, [view]);

  const fetchCourses = async () => {
    try {
      const res = await axios.get(`${API_URL}/pl/courses`);
      setCourses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchLecturers = async () => {
    try {
      const res = await axios.get(`${API_URL}/pl/lecturers`);
      setLecturers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchReports = async () => {
    try {
      const res = await axios.get(`${API_URL}/reports`);
      setReports(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMonitoring = async () => {
    try {
      const res = await axios.get(`${API_URL}/pl/monitoring`);
      setMonitoring(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchClasses = async () => {
    try {
      const res = await axios.get(`${API_URL}/reports`);
      setClasses(res.data);
    } catch (err) {
      console.error("Error fetching classes:", err);
    }
  };

  const fetchRating = async () => {
    try {
      const res = await axios.get(`${API_URL}/pl/class-rating`);
      setRating(res.data);
    } catch (err) {
      console.error("Error fetching rating:", err);
    }
  };

  const handleAddCourse = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/pl/courses`, newCourse);
      setMessage(res.data.message);
      setNewCourse({ course_name: "", course_code: "" });
      fetchCourses();
    } catch (err) {
      console.error(err);
      setMessage("Error adding course");
    }
  };

  const handleAssignCourse = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/pl/assign-lecturer`, assignCourse);
      setMessage(res.data.message);
      setAssignCourse({ course_id: "", lecturer_id: "" });
    } catch (err) {
      console.error(err);
      setMessage("Successfully assigning lecturer");
    }
  };

  const downloadExcel = (data, fileName) => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, fileName);
  };

  const filteredCourses = courses.filter(c =>
    c.course_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.course_code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredLecturers = lecturers.filter(l =>
    l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredReports = reports.filter(r =>
    r.faculty_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.class_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.course_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredMonitoring = monitoring.filter(m =>
    m.class_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.course_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredClasses = classes.filter(c =>
    c.class_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.course_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredRating = rating.filter(r =>
    r.class_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.course_name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const handleLogout = () => {
  // Clear session or token (modify if you use auth tokens)
  localStorage.clear();
  sessionStorage.clear();

  // Redirect to login
  navigate("/login");
};


  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <div className="bg-primary text-white p-3" style={{ width: "250px" }}>
        <h4 className="text-center">PL Panel</h4>
        <hr />
        <ul className="nav flex-column">
          <li className="nav-item">
            <button className={`nav-link btn btn-link text-start ${view === "courses" ? "text-info" : "text-white"}`} onClick={() => setView("courses")}>Courses</button>
          </li>
          <li className="nav-item">
            <button className={`nav-link btn btn-link text-start ${view === "lecturers" ? "text-info" : "text-white"}`} onClick={() => setView("lecturers")}>Lecturers</button>
          </li>
          <li className="nav-item">
            <button className={`nav-link btn btn-link text-start ${view === "reports" ? "text-info" : "text-white"}`} onClick={() => setView("reports")}>Reports</button>
          </li>
          <li className="nav-item">
            <button className={`nav-link btn btn-link text-start ${view === "monitoring" ? "text-info" : "text-white"}`} onClick={() => setView("monitoring")}>Monitoring</button>
          </li>
          <li className="nav-item">
            <button className={`nav-link btn btn-link text-start ${view === "classes" ? "text-info" : "text-white"}`} onClick={() => setView("classes")}>Classes</button>
          </li>
          <li className="nav-item">
            <button className={`nav-link btn btn-link text-start ${view === "rating" ? "text-info" : "text-white"}`} onClick={() => setView("rating")}>Rating</button>
          </li>
        </ul>
        <hr />
         {/* 🔓 Styled Logout Button at Bottom */}
  <button
    className="btn btn-outline-light text-start mt-auto"
    style={{ border: "none", padding: "10px 20px" }}
    onClick={handleLogout}
  >
    <FaSignOutAlt style={{ marginRight: "8px" }} />
    Logout
  </button>

      </div>
      
 

      {/* Main Content Area */}
      <div className="flex-grow-1">
        {/* Top Navbar */}
        <nav className="navbar navbar-expand navbar-dark bg-primary shadow-sm px-4">
          <span className="navbar-brand mb-0 h5">PL Dashboard</span>
        </nav>

        {/* Main Content */}
        <div className="container p-4">
          <h2>Program Leader Dashboard</h2>
          <div className="btn-group mb-4">
            <button className="btn btn-outline-primary" onClick={() => setView("courses")}>Courses</button>
            <button className="btn btn-outline-primary" onClick={() => setView("lecturers")}>Lecturers</button>
            <button className="btn btn-outline-primary" onClick={() => setView("reports")}>Reports</button>
            <button className="btn btn-outline-primary" onClick={() => setView("monitoring")}>Monitoring</button>
            <button className="btn btn-outline-primary" onClick={() => setView("classes")}>Classes</button>
            <button className="btn btn-outline-primary" onClick={() => setView("rating")}>Rating</button>
          </div>

          {message && <div className="alert alert-info">{message}</div>}

          {/* Courses */}
          {view === "courses" && (
            <div>
              <h4>Add Course</h4>
              <form className="mb-3" onSubmit={handleAddCourse}>
                <div className="row">
                  <div className="col-md-5 mb-2">
                    <input type="text" className="form-control" placeholder="Course Name" value={newCourse.course_name} onChange={e => setNewCourse({ ...newCourse, course_name: e.target.value })} required />
                  </div>
                  <div className="col-md-5 mb-2">
                    <input type="text" className="form-control" placeholder="Course Code" value={newCourse.course_code} onChange={e => setNewCourse({ ...newCourse, course_code: e.target.value })} required />
                  </div>
                  <div className="col-md-2 mb-2">
                    <button className="btn btn-success w-100" type="submit">Add</button>
                  </div>
                </div>
              </form>

              <h5>Search Courses</h5>
              <div className="d-flex mb-2">
                <input type="text" className="form-control me-2" placeholder="Search..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                <button className="btn btn-success" onClick={() => downloadExcel(filteredCourses, "Courses.xlsx")}>Download Excel</button>
              </div>

              <h5>Existing Courses</h5>
              <ul className="list-group">
                {filteredCourses.map(c => (
                  <li key={c.id} className="list-group-item">{c.course_name} ({c.course_code})</li>
                ))}
              </ul>

              <h4 className="mt-4">Assign Lecturer to Course</h4>
              <form onSubmit={handleAssignCourse}>
                <div className="row">
                  <div className="col-md-5 mb-2">
                    <select className="form-select" value={assignCourse.course_id} onChange={e => setAssignCourse({ ...assignCourse, course_id: e.target.value })} required>
                      <option value="">Select Course</option>
                      {courses.map(c => <option key={c.id} value={c.id}>{c.course_name}</option>)}
                    </select>
                  </div>
                  <div className="col-md-5 mb-2">
                    <select className="form-select" value={assignCourse.lecturer_id} onChange={e => setAssignCourse({ ...assignCourse, lecturer_id: e.target.value })} required>
                      <option value="">Select Lecturer</option>
                      {lecturers.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                    </select>
                  </div>
                  <div className="col-md-2 mb-2">
                    <button className="btn btn-primary w-100" type="submit">Assign</button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* Lecturers */}
          {view === "lecturers" && (
            <div>
              <h4>Search Lecturers</h4>
              <div className="d-flex mb-2">
                <input type="text" className="form-control me-2" placeholder="Search..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                <button className="btn btn-success" onClick={() => downloadExcel(filteredLecturers, "Lecturers.xlsx")}>Download Excel</button>
              </div>
              <h4>Lecturers</h4>
              <ul className="list-group">
                {filteredLecturers.map(l => <li key={l.id} className="list-group-item">{l.name} ({l.email})</li>)}
              </ul>
            </div>
          )}

          {/* Reports */}
          {view === "reports" && (
            <div>
              <h4>Search Reports</h4>
              <div className="d-flex mb-2">
                <input type="text" className="form-control me-2" placeholder="Search..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                <button className="btn btn-success" onClick={() => downloadExcel(filteredReports, "Reports.xlsx")}>Download Excel</button>
              </div>
              <h4>Reports</h4>
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Faculty</th>
                    <th>Class</th>
                    <th>Course</th>
                    <th>Week</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredReports.map(r => (
                    <tr key={r.id}>
                      <td>{r.faculty_name}</td>
                      <td>{r.class_name}</td>
                      <td>{r.course_name}</td>
                      <td>{r.week_of_reporting}</td>
                      <td>{r.lecture_date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Monitoring */}
          {view === "monitoring" && (
            <div>
              <h4>Search Monitoring</h4>
              <div className="d-flex mb-2">
                <input type="text" className="form-control me-2" placeholder="Search..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                <button className="btn btn-success" onClick={() => downloadExcel(filteredMonitoring, "Monitoring.xlsx")}>Download Excel</button>
              </div>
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
                  {filteredMonitoring.map(m => (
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

          {/* Classes */}
          {view === "classes" && (
            <div>
              <h4>Search Classes</h4>
              <div className="d-flex mb-2">
                <input type="text" className="form-control me-2" placeholder="Search..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                <button className="btn btn-success" onClick={() => downloadExcel(filteredClasses, "Classes.xlsx")}>Download Excel</button>
              </div>
              <h4>Classes</h4>
              <ul className="list-group">
                {filteredClasses.map(c => <li key={c.id} className="list-group-item">{c.class_name} - {c.course_name}</li>)}
              </ul>
            </div>
          )}

          {/* Rating */}
          {view === "rating" && (
            <div>
              <h4>Search Rating</h4>
              <div className="d-flex mb-2">
                <input type="text" className="form-control me-2" placeholder="Search..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                <button className="btn btn-success" onClick={() => downloadExcel(filteredRating, "Rating.xlsx")}>Download Excel</button>
              </div>
              <h4>Rating</h4>
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Class</th>
                    <th>Course</th>
                    <th>Attendance %</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRating.map(r => (
                    <tr key={r.class_name + r.course_name}>
                      <td>{r.class_name}</td>
                      <td>{r.course_name}</td>
                      <td>{r.attendance_percentage}%</td>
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
