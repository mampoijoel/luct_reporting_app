import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import db from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Register route
app.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ message: "All fields required" });
  }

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

// ✅ Login route
app.post("/login", (req, res) => {
  const { email, password, role } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ? AND role = ?",
    [email, role],
    async (err, results) => {
      if (err) return res.status(500).json({ message: "Server error" });
      if (results.length === 0) {
        return res.status(400).json({ message: "User not found" });
      }

      const user = results[0];
      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(400).json({ message: "Invalid credentials" });
      }

      res.json({
        message: "✅ Login successful",
        user: { id: user.id, name: user.name, role: user.role }
      });
    }
  );
});

// Add this to your server.js (below login route)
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
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Server error" });
    }
    res.json(results);
  });
});


// 1️⃣ Get unique classes for a lecturer
app.get("/lecturer-classes/:lecturer", (req, res) => {
  const { lecturer } = req.params;
  const sql = `
    SELECT DISTINCT class_name, course_name, lecture_time, venue
    FROM reports
    WHERE lecturer_name = ?
  `;
  db.query(sql, [lecturer], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Server error" });
    }
    res.json(results);
  });
});
// ✅ Lecturer Monitoring: get attendance stats for their classes only
app.get("/lecturer-monitoring/:lecturer", (req, res) => {
  const { lecturer } = req.params;
  const sql = `
    SELECT 
      class_name, 
      course_name,
      SUM(students_present) AS total_present,
      SUM(total_registered) AS total_students
    FROM reports
    WHERE lecturer_name = ?
    GROUP BY class_name, course_name
    ORDER BY class_name, course_name
  `;

  db.query(sql, [lecturer], (err, results) => {
    if (err) {
      console.error("❌ Error fetching monitoring:", err);
      return res.status(500).json({ message: "Server error" });
    }
    res.json(results);
  });
});




// 3️⃣ Rating: calculate average attendance % per class
// ✅ Rating: calculate average attendance % per class (ignore lecturer_name)
app.get("/pl/class-rating", (req, res) => {
  const sql = `
    SELECT class_name, course_name,
      ROUND(SUM(students_present)/SUM(total_registered)*100, 2) AS attendance_percentage
    FROM reports
    GROUP BY class_name, course_name
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Server error" });
    }
    res.json(results);
  });
});


// ✅ Get all lecturers (for PL dropdown / selection)
app.get("/pl/lecturers", (req, res) => {
  db.query(
    "SELECT id, name, email FROM users WHERE role='lecturer'",
    (err, results) => {
      if (err) {
        console.error("DB Error:", err);
        return res.status(500).json({ message: "Server error" });
      }
      res.json(results);
    }
  );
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
  if (!course_name || !course_code)
    return res.status(400).json({ message: "All fields required" });

  db.query(
    "INSERT INTO courses (course_name, course_code) VALUES (?, ?)",
    [course_name, course_code],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Error adding course" });
      }
      res.json({ message: "✅ Course added successfully" });
    }
  );
});

// --- Lecturers ---
app.get("/pl/lecturers", (req, res) => {
  db.query("SELECT id, name, email FROM users WHERE role='lecturer'", (err, results) => {
    if (err) return res.status(500).json({ message: "Server error" });
    res.json(results);
  });
});

// --- Assign lecturer to course ---
app.post("/pl/assign-lecturer", (req, res) => {
  const { course_id, lecturer_id } = req.body;
  if (!course_id || !lecturer_id)
    return res.status(400).json({ message: "All fields required" });

  db.query(
    "INSERT INTO course_assignments (course_id, lecturer_id) VALUES (?, ?)",
    [course_id, lecturer_id],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Error assigning lecturer" });
      }
      res.json({ message: "✅ Lecturer assigned to course successfully" });
    }
  );
});


// ✅ Submit lecturer rating
app.post("/submit-rating", (req, res) => {
  const { student_id, lecturer_id, course_id, rating, comment } = req.body;

  if (!student_id || !lecturer_id || !course_id || !rating) {
    return res.status(400).json({ message: "All fields required" });
  }

  db.query(
    "INSERT INTO lecturer_ratings (student_id, lecturer_id, course_id, rating, comment) VALUES (?, ?, ?, ?, ?)",
    [student_id, lecturer_id, course_id, rating, comment || null],
    (err, result) => {
      if (err) {
        console.error("❌ DB Error:", err);
        return res.status(500).json({ message: "Error submitting rating" });
      }
      res.json({ message: "✅ Rating submitted successfully", ratingId: result.insertId });
    }
  );
});


// ✅ Lecturer Dashboard: Rating - list all students with tick options
app.get("/pl/rating", (req, res) => {
  const sql = `
    SELECT id AS student_id, name AS student_name, email
    FROM users
    WHERE role='student'
    ORDER BY name
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error("❌ Error fetching students:", err);
      return res.status(500).json({ message: "Server error" });
    }

    // Add default status options for tick boxes
    const studentsWithStatus = results.map((s) => ({
      ...s,
      statusOptions: ["Active", "Lazy", "Other"], // tick options
      selectedStatus: null, // frontend will update when selected
    }));

    res.json(studentsWithStatus);
  });
});

//✅ Add a lecturer rating (PRL -> Lecturer)
app.post("/pl/rating", async (req, res) => {
  const { lecturer_id, rater_id, rating, comment } = req.body;

  if (!lecturer_id || !rater_id || !rating) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    await db.execute(
      "INSERT INTO lecturer_ratings (lecturer_id, rater_id, rating, comment, created_at) VALUES (?, ?, ?, ?, NOW())",
      [lecturer_id, rater_id, rating, comment || null]
    );

    res.json({ message: "✅ Rating submitted successfully" });
  } catch (err) {
    console.error("Error saving rating:", err);
    res.status(500).json({ message: "Error saving rating" });
  }
});

// ✅ Get all submitted ratings with lecturer info
app.get("/pl/rating", async (req, res) => {
  try {
    const [rows] = await db.execute(`
      SELECT lr.id, u.name AS lecturer_name, lr.rating, lr.comment, lr.created_at
      FROM lecturer_ratings lr
      JOIN users u ON lr.lecturer_id = u.id
      ORDER BY lr.created_at DESC
    `);
    res.json(rows);
  } catch (err) {
    console.error("Error fetching ratings:", err);
    res.status(500).json({ message: "Error fetching ratings" });
  }
});


// ✅ Get all lecturers (for dropdown)
app.get("/pl/lecturers", async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT id, name FROM users WHERE role='lecturer' ORDER BY name");
    res.json(rows);
  } catch (err) {
    console.error("Error fetching lecturers:", err);
    res.status(500).json({ message: "Error fetching lecturers" });
  }
});


app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
