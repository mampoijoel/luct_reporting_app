import React, { useState } from "react";

export default function LecturerForm() {
  const [form, setForm] = useState({
    faculty_name: "",
    class_name: "",
    week_of_reporting: "",
    lecture_date: "",
    course_name: "",
    course_code: "",
    lecturer_name: "",
    students_present: "",
    total_registered: "",
    venue: "",
    lecture_time: "",
    topic_taught: "",
    learning_outcomes: "",
    recommendations: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Convert numeric fields to numbers
    const payload = {
      ...form,
      week_of_reporting: Number(form.week_of_reporting),
      students_present: Number(form.students_present),
      total_registered: Number(form.total_registered)
    };

    try {
      const res = await fetch("http://localhost:5000/add-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      setMessage(data.message || "Server error");

      if (data.error) console.error("Backend error:", data.error);

    } catch (err) {
      console.error("Fetch error:", err);
      setMessage("Server error");
    }
  };

  return (
    <div className="container p-4">
      <h3>Lecturer Reporting Form</h3>
      {message && <div className="alert alert-info">{message}</div>}
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6 mb-3">
            <input type="text" name="faculty_name" placeholder="Faculty Name" className="form-control" onChange={handleChange} required />
          </div>
          <div className="col-md-6 mb-3">
            <input type="text" name="class_name" placeholder="Class Name" className="form-control" onChange={handleChange} required />
          </div>
        </div>

        <div className="row">
          <div className="col-md-4 mb-3">
            <input type="number" name="week_of_reporting" placeholder="Week of Reporting" className="form-control" onChange={handleChange} required />
          </div>
          <div className="col-md-4 mb-3">
            <input type="date" name="lecture_date" className="form-control" onChange={handleChange} required />
          </div>
          <div className="col-md-4 mb-3">
            <input type="text" name="course_name" placeholder="Course Name" className="form-control" onChange={handleChange} required />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <input type="text" name="course_code" placeholder="Course Code" className="form-control" onChange={handleChange} required />
          </div>
          <div className="col-md-6 mb-3">
            <input type="text" name="lecturer_name" placeholder="Lecturer Name" className="form-control" onChange={handleChange} required />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <input type="number" name="students_present" placeholder="Students Present" className="form-control" onChange={handleChange} required />
          </div>
          <div className="col-md-6 mb-3">
            <input type="number" name="total_registered" placeholder="Total Registered" className="form-control" onChange={handleChange} required />
          </div>
        </div>

        <div className="mb-3">
          <input type="text" name="venue" placeholder="Venue" className="form-control" onChange={handleChange} />
        </div>
        <div className="mb-3">
          <input type="text" name="lecture_time" placeholder="Scheduled Lecture Time" className="form-control" onChange={handleChange} />
        </div>
        <div className="mb-3">
          <input type="text" name="topic_taught" placeholder="Topic Taught" className="form-control" onChange={handleChange} />
        </div>
        <div className="mb-3">
          <textarea name="learning_outcomes" placeholder="Learning Outcomes" className="form-control" onChange={handleChange}></textarea>
        </div>
        <div className="mb-3">
          <textarea name="recommendations" placeholder="Recommendations" className="form-control" onChange={handleChange}></textarea>
        </div>

        <button type="submit" className="btn btn-primary">Submit Report</button>
      </form>
    </div>
  );
}
