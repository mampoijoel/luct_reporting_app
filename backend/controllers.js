import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import db from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

// -------------------- AUTH --------------------

// ✅ Register student/lecturer/PRL
app.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
      [name, email, hashedPassword, role],
      (err, result) => {
        if (err) {
          console.error(err);
          return res.status(500).json({ message: "Error registering user" });
        }
        res.json({ message: "✅ User registered successfully" });
      }
    );
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Login
app.post("/login", (req, res) => {
  const { email, password, role } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ? AND role = ?",
    [email, role],
    async (err, results) => {
      if (err) return res.status(500).json({ message: "Server error" });
      if (results.length === 0) return res.status(400).json({ message: "User not found" });

      const user = results[0];
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

      res.json({
        message: "✅ Login successful",
        user: { id: user.id, name: user.name, role: user.role }
      });
    }
  );
});

// -------------------- REPORTS --------------------

// Add report
app.post("/add-report", async (req, res) => {
  const {
    faculty_name,
    class_name,
    week_of_reporting,
    lecture_date,
    course_name,
    course_code,
    lecturer_name,
    students_present,
    total_registered,
    venue,
    lecture_time,
    topic_taught,
    learning_outcomes,
    recommendations
  } = req.body;

  if (!faculty_name || !class_name || !week_of_reporting || !lecture_date || !course_name || !course_code || !lecturer_name) {
    return res.status(400).json({ message: "Required fields missing" });
  }

  try {
    await db.execute(
      `INSERT INTO reports 
      (faculty_name, class_name, week_of_reporting, lecture_date, course_name, course_code, lecturer_name, students_present, total_registered, venue, lecture_time, topic_taught, learning_outcomes, recommendations)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        faculty_name,
        class_name,
        week_of_reporting,
        lecture_date,
        course_name,
        course_code,
        lecturer_name,
        students_present,
        total_registered,
        venue || "",
        lecture_time || "",
        topic_taught || "",
        learning_outcomes || "",
        recommendations || ""
      ]
    );
    res.json({ message: "✅ Report submitted successfully" });
  } catch (err) {
    console.error("DB Error:", err);
    res.status(500).json({ message: "Server error", error: err.sqlMessage });
  }
});

// Get all reports
app.get("/reports", (req, res) => {
  db.query("SELECT * FROM reports ORDER BY created_at DESC", (err, results) => {
    if (err) return res.status(500).json({ message: "Server error" });
    res.json(results);
  });
});

// -------------------- MONITORING & RATINGS --------------------

// Get monitoring (for StudentDashboard)
app.get("/pl/monitoring", (req, res) => {
  const sql = `
    SELECT class_name, course_name,
      SUM(students_present) AS total_present,
      SUM(total_registered) AS total_registered
    FROM reports
    GROUP BY class_name, course_name
    ORDER BY class_name, course_name
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Server error" });
    res.json(results);
  });
});

// Get class ratings (attendance percentage)
app.get("/pl/class-rating", (req, res) => {
  const sql = `
    SELECT class_name, course_name,
      ROUND(SUM(students_present)/SUM(total_registered)*100, 2) AS attendance_percentage
    FROM reports
    GROUP BY class_name, course_name
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Server error" });
    res.json(results);
  });
});

// -------------------- LECTURERS & COURSES --------------------

// Get lecturers
app.get("/pl/lecturers", (req, res) => {
  db.query("SELECT id, name, email FROM users WHERE role='lecturer'", (err, results) => {
    if (err) return res.status(500).json({ message: "Server error" });
    res.json(results);
  });
});

// Get courses
app.get("/pl/courses", (req, res) => {
  db.query("SELECT * FROM courses ORDER BY id DESC", (err, results) => {
    if (err) return res.status(500).json({ message: "Server error" });
    res.json(results);
  });
});

// Add course
app.post("/pl/courses", (req, res) => {
  const { course_name, course_code } = req.body;
  if (!course_name || !course_code) return res.status(400).json({ message: "All fields required" });

  db.query("INSERT INTO courses (course_name, course_code) VALUES (?, ?)", [course_name, course_code], (err, result) => {
    if (err) return res.status(500).json({ message: "Error adding course" });
    res.json({ message: "✅ Course added successfully" });
  });
});

// Assign lecturer to course
app.post("/pl/assign-lecturer", (req, res) => {
  const { course_id, lecturer_id } = req.body;
  if (!course_id || !lecturer_id) return res.status(400).json({ message: "All fields required" });

  db.query("INSERT INTO course_assignments (course_id, lecturer_id) VALUES (?, ?)", [course_id, lecturer_id], (err, result) => {
    if (err) return res.status(500).json({ message: "Error assigning lecturer" });
    res.json({ message: "✅ Lecturer assigned to course successfully" });
  });
});

// -------------------- STUDENT RATINGS --------------------

// Submit lecturer rating (student -> lecturer)
app.post("/student/rate-lecturer", (req, res) => {
  const { student_id, lecturer_id, course_id, rating, comment } = req.body;

  if (!student_id || !lecturer_id || !course_id || !rating) return res.status(400).json({ message: "All fields required" });

  const sql = `
    INSERT INTO lecturer_ratings (student_id, lecturer_id, course_id, rating, comment)
    VALUES (?, ?, ?, ?, ?)
  `;
  db.query(sql, [student_id, lecturer_id, course_id, rating, comment || null], (err, result) => {
    if (err) return res.status(500).json({ message: "Error submitting rating" });
    res.json({ message: "✅ Rating submitted successfully" });
  });
});

// Get all students (optional for status/rating)
app.get("/pl/students", (req, res) => {
  const sql = "SELECT id AS student_id, name AS student_name, email FROM users WHERE role='student' ORDER BY name";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Server error" });
    const studentsWithStatus = results.map(s => ({ ...s, statusOptions: ["Active","Lazy","Other"], selectedStatus: null }));
    res.json(studentsWithStatus);
  });
});

// Submit student status ratings
app.post("/pl/students/status", async (req, res) => {
  const ratings = req.body; // [{ student_id, status }, ...]
  if (!Array.isArray(ratings) || ratings.length === 0) return res.status(400).json({ message: "No ratings provided" });

  try {
    const sql = "INSERT INTO student_ratings (student_id, status) VALUES (?, ?) ON DUPLICATE KEY UPDATE status = VALUES(status)";
    for (const r of ratings) {
      if (!r.student_id || !r.status) continue;
      await db.execute(sql, [r.student_id, r.status]);
    }
    res.json({ message: "✅ Student statuses saved successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.sqlMessage });
  }
});




// Lazzy YOU

// Submit student rating for lecturer
app.post("/submit-rating", (req, res) => {
  const { student_id, lecturer_id, course_id, rating, comment } = req.body;
  if (!student_id || !lecturer_id || !course_id || !rating) 
    return res.status(400).json({ message: "All fields required" });

  const sql = `
    INSERT INTO student_lecturer_ratings
      (student_id, lecturer_id, course_id, rating, comment, created_at)
    VALUES (?, ?, ?, ?, ?, NOW())
    ON DUPLICATE KEY UPDATE
      rating = VALUES(rating),
      comment = VALUES(comment),
      created_at = NOW()
  `;

  db.query(sql, [student_id, lecturer_id, course_id, rating, comment || null], (err, result) => {
    if (err) return res.status(500).json({ message: "Error submitting rating", error: err.sqlMessage });
    res.json({ message: "✅ Rating submitted successfully", ratingId: result.insertId });
  });
});

// Get all student ratings for lecturers
app.get("/pl/rating", (req, res) => {
  const sql = `
    SELECT slr.id, u.name AS lecturer_name, c.course_name, slr.rating, slr.comment, slr.created_at
    FROM student_lecturer_ratings slr
    JOIN users u ON slr.lecturer_id = u.id
    JOIN courses c ON slr.course_id = c.id
    ORDER BY slr.created_at DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching ratings", error: err.sqlMessage });
    res.json(results);
  });
});



// Submit student rating for lecturer
app.post("/submit-rating", (req, res) => {
  const { student_id, lecturer_id, course_id, rating, comment } = req.body;
  if (!student_id || !lecturer_id || !course_id || !rating) 
    return res.status(400).json({ message: "All fields required" });

  const sql = `
    INSERT INTO student_lecturer_ratings
      (student_id, lecturer_id, course_id, rating, comment, created_at)
    VALUES (?, ?, ?, ?, ?, NOW())
    ON DUPLICATE KEY UPDATE
      rating = VALUES(rating),
      comment = VALUES(comment),
      created_at = NOW()
  `;

  db.query(sql, [student_id, lecturer_id, course_id, rating, comment || null], (err, result) => {
    if (err) return res.status(500).json({ message: "Error submitting rating", error: err.sqlMessage });
    res.json({ message: "✅ Rating submitted successfully", ratingId: result.insertId });
  });
});

// Get all student ratings for lecturers
app.get("/pl/rating", (req, res) => {
  const sql = `
    SELECT slr.id, u.name AS lecturer_name, c.course_name, slr.rating, slr.comment, slr.created_at
    FROM student_lecturer_ratings slr
    JOIN users u ON slr.lecturer_id = u.id
    JOIN courses c ON slr.course_id = c.id
    ORDER BY slr.created_at DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching ratings", error: err.sqlMessage });
    res.json(results);
  });
});



// -------------------- SERVER START --------------------
app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
