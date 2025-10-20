import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import db from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

// --- Auth Routes ---

// Register user
app.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password || !role) return res.status(400).json({ message: "All fields required" });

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
});

// Login user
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

      res.json({ message: "✅ Login successful", user: { id: user.id, name: user.name, role: user.role } });
    }
  );
});

// --- Reports ---

// Add report
app.post("/add-report", async (req, res) => {
  const {
    faculty_name, class_name, week_of_reporting, lecture_date,
    course_name, course_code, lecturer_name, students_present,
    total_registered, venue, lecture_time, topic_taught,
    learning_outcomes, recommendations
  } = req.body;

  if (!faculty_name || !class_name || !week_of_reporting || !lecture_date || !course_name || !course_code || !lecturer_name)
    return res.status(400).json({ message: "Required fields missing" });

  try {
    await db.execute(
      `INSERT INTO reports 
      (faculty_name, class_name, week_of_reporting, lecture_date, course_name, course_code, lecturer_name, students_present, total_registered, venue, lecture_time, topic_taught, learning_outcomes, recommendations)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [faculty_name, class_name, week_of_reporting, lecture_date, course_name, course_code, lecturer_name, students_present, total_registered, venue || "", lecture_time || "", topic_taught || "", learning_outcomes || "", recommendations || ""]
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

// --- Lecturer Classes ---
app.get("/lecturer-classes/:lecturer", (req, res) => {
  const { lecturer } = req.params;
  const sql = `
    SELECT DISTINCT class_name, course_name, lecture_time, venue
    FROM reports
    WHERE TRIM(LOWER(lecturer_name)) = TRIM(LOWER(?))
  `;
  db.query(sql, [lecturer], (err, results) => {
    if (err) return res.status(500).json({ message: "Server error" });
    res.json(results);
  });
});

// --- Monitoring ---

// PL monitoring
app.get("/pl/monitoring", (req, res) => {
  const sql = `
    SELECT class_name, course_name, SUM(students_present) AS total_present, SUM(total_registered) AS total_registered
    FROM reports
    GROUP BY class_name, course_name
    ORDER BY class_name, course_name
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Server error" });
    res.json(results);
  });
});

// Lecturer monitoring
app.get("/lecturer-monitoring/:lecturer", (req, res) => {
  const { lecturer } = req.params;
  const sql = `
    SELECT class_name, course_name, SUM(students_present) AS total_present, SUM(total_registered) AS total_students
    FROM reports
    WHERE lecturer_name = ?
    GROUP BY class_name, course_name
    ORDER BY class_name, course_name
  `;
  db.query(sql, [lecturer], (err, results) => {
    if (err) return res.status(500).json({ message: "Server error" });
    res.json(results);
  });
});

// --- Class Rating ---
app.get("/pl/class-rating", (req, res) => {
  const sql = `
    SELECT class_name, course_name, ROUND(SUM(students_present)/SUM(total_registered)*100, 2) AS attendance_percentage
    FROM reports
    GROUP BY class_name, course_name
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Server error" });
    res.json(results);
  });
});

// --- Courses ---
app.get("/pl/courses", (req, res) => {
  db.query("SELECT * FROM courses ORDER BY id DESC", (err, results) => {
    if (err) return res.status(500).json({ message: "Server error" });
    res.json(results);
  });
});

app.post("/pl/courses", (req, res) => {
  const { course_name, course_code } = req.body;
  if (!course_name || !course_code) return res.status(400).json({ message: "All fields required" });

  db.query("INSERT INTO courses (course_name, course_code) VALUES (?, ?)", [course_name, course_code], (err, result) => {
    if (err) return res.status(500).json({ message: "Error adding course" });
    res.json({ message: "✅ Course added successfully" });
  });
});

// --- Assign lecturer ---
app.post("/pl/assign-lecturer", (req, res) => {
  const { course_id, lecturer_id } = req.body;
  if (!course_id || !lecturer_id) return res.status(400).json({ message: "All fields required" });

  db.query("INSERT INTO course_assignments (course_id, lecturer_id) VALUES (?, ?)", [course_id, lecturer_id], (err, result) => {
    if (err) return res.status(500).json({ message: "Error assigning lecturer" });
    res.json({ message: "✅ Lecturer assigned to course successfully" });
  });
});

// --- Students ---
app.get("/pl/students", (req, res) => {
  db.query("SELECT id, name, email FROM users WHERE role='student' ORDER BY name", (err, results) => {
    if (err) return res.status(500).json({ message: "Server error" });
    res.json(results);
  });
});

// --- Student Ratings ---
// Submit rating
app.post("/submit-rating", (req, res) => {
  const { student_id, lecturer_id, course_id, rating, comment } = req.body;
  if (!student_id || !lecturer_id || !course_id || !rating) return res.status(400).json({ message: "All fields required" });

  db.query("INSERT INTO student_lecturer_ratings (student_id, lecturer_id, course_id, rating, comment, created_at) VALUES (?, ?, ?, ?, ?, NOW())",
    [student_id, lecturer_id, course_id, rating, comment || null],
    (err, result) => {
      if (err) return res.status(500).json({ message: "Error submitting rating" });
      res.json({ message: "✅ Rating submitted successfully", ratingId: result.insertId });
    }
  );
});

// Get all ratings
app.get("/pl/rating", (req, res) => {
  const sql = `
    SELECT lr.id, u.name AS lecturer_name, lr.rating, lr.comment, lr.created_at
    FROM lecturer_ratings lr
    JOIN users u ON lr.lecturer_id = u.id
    ORDER BY lr.created_at DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching ratings" });
    res.json(results);
  });
});


// ✅ Get all lecturers (for PRL Dashboard)
app.get("/pl/lecturers", (req, res) => {
  db.query(
    "SELECT id, name, email FROM users WHERE role = 'lecturer' ORDER BY name",
    (err, results) => {
      if (err) {
        console.error("❌ DB Error:", err);
        return res.status(500).json({ message: "Server error" });
      }
      res.json(results);
    }
  );
});


app.post("/submit-rating", (req, res) => {
  const { student_id, lecturer_id, course_id, rating, comment } = req.body;

  if (!student_id || !lecturer_id || !course_id || !rating) {
    return res.status(400).json({ message: "⚠️ All fields required" });
  }

  const sql = `
    INSERT INTO student_lecturer_ratings 
    (student_id, lecturer_id, course_id, rating, comment, created_at)
    VALUES (?, ?, ?, ?, ?, NOW())
  `;

  db.query(sql, [student_id, lecturer_id, course_id, rating, comment || null], (err, result) => {
    if (err) {
      console.error("❌ Error submitting rating:", err);
      return res.status(500).json({ message: "❌ Error submitting rating", error: err.sqlMessage });
    }
    res.json({ message: "✅ Rating submitted successfully", ratingId: result.insertId });
  });
});



// --- Start Server ---
app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
