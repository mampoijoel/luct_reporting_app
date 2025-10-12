// import React, { useEffect, useState } from "react";

// export default function ReportTable() {
//   const [reports, setReports] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Fetch reports from the backend
//   useEffect(() => {
//     const fetchReports = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/reports"); // create this route in backend
//         const data = await res.json();
//         setReports(data);
//       } catch (err) {
//         console.error("Error fetching reports:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchReports();
//   }, []);

//   if (loading) return <p>Loading reports...</p>;

//   if (reports.length === 0) return <p>No reports submitted yet.</p>;

//   return (
//     <div className="table-responsive">
//       <table className="table table-bordered">
//         <thead>
//           <tr>
//             <th>Faculty</th>
//             <th>Class</th>
//             <th>Week</th>
//             <th>Date</th>
//             <th>Course Name</th>
//             <th>Course Code</th>
//             <th>Lecturer</th>
//             <th>Students Present</th>
//             <th>Total Registered</th>
//             <th>Venue</th>
//             <th>Lecture Time</th>
//             <th>Topic Taught</th>
//             <th>Learning Outcomes</th>
//             <th>Recommendations</th>
//           </tr>
//         </thead>
//         <tbody>
//           {reports.map((report) => (
//             <tr key={report.id}>
//               <td>{report.faculty_name}</td>
//               <td>{report.class_name}</td>
//               <td>{report.week_of_reporting}</td>
//               <td>{report.lecture_date}</td>
//               <td>{report.course_name}</td>
//               <td>{report.course_code}</td>
//               <td>{report.lecturer_name}</td>
//               <td>{report.students_present}</td>
//               <td>{report.total_registered}</td>
//               <td>{report.venue}</td>
//               <td>{report.lecture_time}</td>
//               <td>{report.topic_taught}</td>
//               <td>{report.learning_outcomes}</td>
//               <td>{report.recommendations}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import * as XLSX from "xlsx";

export default function ReportTable() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch reports from the backend
  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await fetch("http://localhost:5000/reports"); // create this route in backend
        const data = await res.json();
        setReports(data);
      } catch (err) {
        console.error("Error fetching reports:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  // Search filter
  const filteredReports = reports.filter((report) =>
    Object.values(report).some((value) =>
      value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // Export to Excel
  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(filteredReports);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Reports");
    XLSX.writeFile(workbook, "reports.xlsx");
  };

  if (loading) return <p>Loading reports...</p>;

  if (reports.length === 0) return <p>No reports submitted yet.</p>;

  return (
    <div className="table-responsive p-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <input
          type="text"
          className="form-control w-50"
          placeholder="Search reports..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="btn btn-success ms-3" onClick={exportToExcel}>
          Download Excel
        </button>
      </div>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Faculty</th>
            <th>Class</th>
            <th>Week</th>
            <th>Date</th>
            <th>Course Name</th>
            <th>Course Code</th>
            <th>Lecturer</th>
            <th>Students Present</th>
            <th>Total Registered</th>
            <th>Venue</th>
            <th>Lecture Time</th>
            <th>Topic Taught</th>
            <th>Learning Outcomes</th>
            <th>Recommendations</th>
          </tr>
        </thead>
        <tbody>
          {filteredReports.map((report) => (
            <tr key={report.id}>
              <td>{report.faculty_name}</td>
              <td>{report.class_name}</td>
              <td>{report.week_of_reporting}</td>
              <td>{report.lecture_date}</td>
              <td>{report.course_name}</td>
              <td>{report.course_code}</td>
              <td>{report.lecturer_name}</td>
              <td>{report.students_present}</td>
              <td>{report.total_registered}</td>
              <td>{report.venue}</td>
              <td>{report.lecture_time}</td>
              <td>{report.topic_taught}</td>
              <td>{report.learning_outcomes}</td>
              <td>{report.recommendations}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
