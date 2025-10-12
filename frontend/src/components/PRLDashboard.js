// // src/components/PLDashboard.js
// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const API_URL = "http://localhost:5000";

// export default function PLDashboard() {
//   const [view, setView] = useState("courses"); // courses | reports | monitoring | classes | lecturers | rating
//   const [courses, setCourses] = useState([]);
//   const [lecturers, setLecturers] = useState([]);
//   const [reports, setReports] = useState([]);
//   const [monitoring, setMonitoring] = useState([]);
//   const [classes, setClasses] = useState([]);
//   const [rating, setRating] = useState([]);

//   const [newCourse, setNewCourse] = useState({ course_name: "", course_code: "" });
//   const [assignCourse, setAssignCourse] = useState({ course_id: "", lecturer_id: "" });
//   const [message, setMessage] = useState("");

//   // Load data when view changes
//   useEffect(() => {
//     if (view === "courses") fetchCourses();
//     if (view === "lecturers") fetchLecturers();
//     if (view === "reports") fetchReports();
//     if (view === "monitoring") fetchMonitoring();
//     if (view === "classes") fetchClasses();
//     if (view === "rating") fetchRating();
//   }, [view]);

//   // --- API calls ---
//   const fetchCourses = async () => {
//     try {
//       const res = await axios.get(`${API_URL}/pl/courses`);
//       setCourses(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const fetchLecturers = async () => {
//     try {
//       const res = await axios.get(`${API_URL}/pl/lecturers`);
//       setLecturers(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const fetchReports = async () => {
//     try {
//       const res = await axios.get(`${API_URL}/reports`);
//       setReports(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const fetchMonitoring = async () => {
//     try {
//       const res = await axios.get(`${API_URL}/pl/monitoring`);
//       setMonitoring(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };


//   const fetchClasses = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/reports"); // all reports
//       setClasses(res.data);
//     } catch (err) {
//       console.error("Error fetching classes:", err);
//     }
//   };

//   const fetchRating = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/pl/class-rating");
//       setRating(res.data);
//     } catch (err) {
//       console.error("Error fetching rating:", err);
//     }
//   };

//   // --- Actions ---
//   const handleAddCourse = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post(`${API_URL}/pl/courses`, newCourse);
//       setMessage(res.data.message);
//       setNewCourse({ course_name: "", course_code: "" });
//       fetchCourses();
//     } catch (err) {
//       console.error(err);
//       setMessage("Error adding course");
//     }
//   };

//   const handleAssignCourse = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post(`${API_URL}/pl/assign-lecturer`, assignCourse);
//       setMessage(res.data.message);
//       setAssignCourse({ course_id: "", lecturer_id: "" });
//     } catch (err) {
//       console.error(err);
//       setMessage("Error assigning lecturer");
//     }
//   };

//   return (
//     <div className="container p-4">
//       <h2>Program Leader Dashboard</h2>
//       <div className="btn-group mb-4">
//         <button className="btn btn-outline-primary" onClick={() => setView("courses")}>Courses</button>
//         <button className="btn btn-outline-primary" onClick={() => setView("lecturers")}>Lecturers</button>
//         <button className="btn btn-outline-primary" onClick={() => setView("reports")}>Reports</button>
//         <button className="btn btn-outline-primary" onClick={() => setView("monitoring")}>Monitoring</button>
//         <button className="btn btn-outline-primary" onClick={() => setView("classes")}>Classes</button>
//         <button className="btn btn-outline-primary" onClick={() => setView("rating")}>Rating</button>
//       </div>

//       {message && <div className="alert alert-info">{message}</div>}

//       {/* Courses */}
//       {view === "courses" && (
//         <div>


//           <h5>Existing Courses</h5>
//           <ul className="list-group">
//             {courses.map(c => (
//               <li key={c.id} className="list-group-item">{c.course_name} ({c.course_code})</li>
//             ))}
//           </ul>


//         </div>
//       )}

//       {/* Lecturers */}
//       {view === "lecturers" && (
//         <div>
//           <h4>Lecturers</h4>
//           <ul className="list-group">
//             {lecturers.map(l => <li key={l.id} className="list-group-item">{l.name} ({l.email})</li>)}
//           </ul>
//         </div>
//       )}

//       {/* Reports */}
//       {view === "reports" && (
//         <div>
//           <h4>Reports</h4>
//           <table className="table table-bordered">
//             <thead>
//               <tr>
//                 <th>Faculty</th>
//                 <th>Class</th>
//                 <th>Course</th>
//                 <th>Week</th>
//                 <th>Date</th>
//               </tr>
//             </thead>
//             <tbody>
//               {reports.map(r => (
//                 <tr key={r.id}>
//                   <td>{r.faculty_name}</td>
//                   <td>{r.class_name}</td>
//                   <td>{r.course_name}</td>
//                   <td>{r.week_of_reporting}</td>
//                   <td>{r.lecture_date}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* Monitoring */}
//       {/* Monitoring */}
// {view === "monitoring" && (
//   <div>
//     <h4>Monitoring</h4>
//     <table className="table table-bordered">
//       <thead>
//         <tr>
//           <th>Class</th>
//           <th>Course</th>
//           <th>Students Present</th>
//           <th>Total Registered</th>
//         </tr>
//       </thead>
//       <tbody>
//         {monitoring.map(m => (
//           <tr key={m.class_name + m.course_name}>
//             <td>{m.class_name}</td>
//             <td>{m.course_name}</td>
//             <td>{m.total_present}</td>
//             {/* ✅ fix mismatch: use total_registered, not total_students */}
//             <td>{m.total_registered}</td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   </div>
// )}

//       {/* Classes */}
//       {view === "classes" && (
//         <div>
//           <h4>Classes</h4>
//           <ul className="list-group">
//             {classes.map(c => <li key={c.id} className="list-group-item">{c.class_name} - {c.course_name}</li>)}
//           </ul>
//         </div>
//       )}

//       {/* Rating */}
//       {view === "rating" && (
//         <div>
//           <h4>Rating</h4>
//           <table className="table table-bordered">
//             <thead>
//               <tr>
//                 <th>Class</th>
//                 <th>Course</th>
//                 <th>Attendance %</th>
//               </tr>
//             </thead>
//             <tbody>
//               {rating.map(r => (
//                 <tr key={r.class_name + r.course_name}>
//                   <td>{r.class_name}</td>
//                   <td>{r.course_name}</td>
//                   <td>{r.attendance_percentage}%</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//     </div>
//   );
// }


import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000";

export default function PRLDashboard() {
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

  // --- Rating states ---
  const [selectedLecturer, setSelectedLecturer] = useState("");
  const [selectedRating, setSelectedRating] = useState(0);
  const [comment, setComment] = useState("");

  // Load data when view changes
  useEffect(() => {
    if (view === "courses") fetchCourses();
    if (view === "lecturers") fetchLecturers();
    if (view === "reports") fetchReports();
    if (view === "monitoring") fetchMonitoring();
    if (view === "classes") fetchClasses();
    if (view === "rating") {
      fetchLecturers(); // need lecturers for dropdown
      fetchRating();
    }
  }, [view]);

  // --- API calls ---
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
      const res = await axios.get(`${API_URL}/reports`); // all reports
      setClasses(res.data);
    } catch (err) {
      console.error("Error fetching classes:", err);
    }
  };

  const fetchRating = async () => {
    try {
      const res = await axios.get(`${API_URL}/pl/rating`);
      setRating(res.data);
    } catch (err) {
      console.error("Error fetching rating:", err);
    }
  };

  // --- Actions ---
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
      setMessage("Error assigning lecturer");
    }
  };

  const handleSubmitRating = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/pl/rating`, {
        lecturer_id: selectedLecturer,
        rater_id: 1, // 🔴 replace with logged-in PRL id
        rating: selectedRating,
        comment,
      });
      setMessage("Rating submitted successfully");
      setSelectedLecturer("");
      setSelectedRating(0);
      setComment("");
      fetchRating();
    } catch (err) {
      console.error("Error submitting rating:", err);
      setMessage("Error submitting rating");
    }
  };

  return (
    <div className="container p-4">
      <h2>Principal Lecturer Dashboard</h2>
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
          <h5>Existing Courses</h5>
          <ul className="list-group">
            {courses.map((c) => (
              <li key={c.id} className="list-group-item">
                {c.course_name} ({c.course_code})
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Lecturers */}
      {view === "lecturers" && (
        <div>
          <h4>Lecturers</h4>
          <ul className="list-group">
            {lecturers.map((l) => (
              <li key={l.id} className="list-group-item">
                {l.name} ({l.email})
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Reports */}
      {view === "reports" && (
        <div>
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
              {reports.map((r) => (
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

      {/* Classes */}
      {view === "classes" && (
        <div>
          <h4>Classes</h4>
          <ul className="list-group">
            {classes.map((c) => (
              <li key={c.id} className="list-group-item">
                {c.class_name} - {c.course_name}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Rating */}
      {view === "rating" && (
        <div>
          <h4>Rate Lecturers</h4>
          <form onSubmit={handleSubmitRating}>
            <div className="mb-3">
              <label>Lecturer</label>
              <select
                className="form-control"
                value={selectedLecturer}
                onChange={(e) => setSelectedLecturer(e.target.value)}
                required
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
              <label>Rating</label>
              <div>
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    style={{
                      fontSize: "24px",
                      cursor: "pointer",
                      color: star <= selectedRating ? "gold" : "gray",
                    }}
                    onClick={() => setSelectedRating(star)}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-3">
              <label>Comment</label>
              <textarea
                className="form-control"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Optional feedback on report completeness"
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Save Rating
            </button>
          </form>

          <hr />

          <h5>Submitted Ratings</h5>
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Lecturer</th>
                <th>Rating</th>
                <th>Comment</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {rating.map((r) => (
                <tr key={r.id}>
                  <td>{r.lecturer_name}</td>
                  <td>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</td>
                  <td>{r.comment || "-"}</td>
                  <td>{new Date(r.created_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
