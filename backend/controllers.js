// import db from "./db.js";
// import bcrypt from "bcrypt";

// // REGISTER
// export const registerUser = async (req, res) => {
//   const { name, email, password, role } = req.body;
//   if (!name || !email || !password || !role) {
//     return res.json({ message: "All fields are required" });
//   }

//   try {
//     const [existing] = await db.execute("SELECT * FROM users WHERE email = ?", [email]);
//     if (existing.length > 0) return res.json({ message: "Email already exists" });

//     const hashed = await bcrypt.hash(password, 10);
//     await db.execute(
//       "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
//       [name, email, hashed, role]
//     );

//     res.json({ message: "User registered successfully" });
//   } catch (err) {
//     console.error(err);
//     res.json({ message: "Server error" });
//   }
// };

// // LOGIN
// export const loginUser = async (req, res) => {
//   const { email, password, role } = req.body;

//   try {
//     const [rows] = await db.execute("SELECT * FROM users WHERE email = ? AND role = ?", [email, role]);
//     if (rows.length === 0) return res.json({ message: "Invalid credentials" });

//     const user = rows[0];
//     const match = await bcrypt.compare(password, user.password);
//     if (!match) return res.json({ message: "Invalid credentials" });

//     res.json({ message: "Login successful", user: { id: user.id, name: user.name, role: user.role } });
//   } catch (err) {
//     console.error(err);
//     res.json({ message: "Server error" });
//   }
// };


// //Here i dealing with Lacture

// // Add new report
// export const addReport = async (req, res) => {
//   const {
//     faculty_name,
//     class_name,
//     week_of_reporting,
//     lecture_date,
//     course_name,
//     course_code,
//     lecturer_name,
//     students_present,
//     total_registered,
//     venue,
//     lecture_time,
//     topic_taught,
//     learning_outcomes,
//     recommendations
//   } = req.body;

//   if (!faculty_name || !class_name || !week_of_reporting || !lecture_date || !course_name || !course_code || !lecturer_name || !students_present || !total_registered) {
//     return res.status(400).json({ message: "All required fields must be filled" });
//   }

//   db.query(
//     `INSERT INTO reports
//     (faculty_name, class_name, week_of_reporting, lecture_date, course_name, course_code, lecturer_name, students_present, total_registered, venue, lecture_time, topic_taught, learning_outcomes, recommendations)
//     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
//     [faculty_name, class_name, week_of_reporting, lecture_date, course_name, course_code, lecturer_name, students_present, total_registered, venue, lecture_time, topic_taught, learning_outcomes, recommendations],
//     (err, result) => {
//       if (err) {
//         console.error(err);
//         return res.status(500).json({ message: "Error saving report" });
//       }
//       res.json({ message: "✅ Report submitted successfully" });
//     }
//   );
// };


// // --- LECTURERS ---
// export const getLecturers = (req, res) => {
//   const sql = "SELECT id, name, email FROM users WHERE role = 'lecturer'";
//   db.query(sql, (err, results) => {
//     if (err) {
//       console.error("Error fetching lecturers:", err);
//       return res.status(500).json({ message: "Server error" });
//     }
//     res.json(results);
//   });
// };

// // --- COURSES ---
// export const getCourses = (req, res) => {
//   const sql = "SELECT * FROM courses ORDER BY id DESC";
//   db.query(sql, (err, results) => {
//     if (err) return res.status(500).json({ message: "Server error" });
//     res.json(results);
//   });
// };

// export const addCourse = (req, res) => {
//   const { course_name, course_code } = req.body;
//   if (!course_name || !course_code) return res.status(400).json({ message: "All fields required" });

//   const sql = "INSERT INTO courses (course_name, course_code) VALUES (?, ?)";
//   db.query(sql, [course_name, course_code], (err, result) => {
//     if (err) return res.status(500).json({ message: "Error adding course" });
//     res.json({ message: "✅ Course added successfully" });
//   });
// };

// // Assign lectures to modules
// export const assignLecturer = (req, res) => {
//   const { course_id, lecturer_id } = req.body;
//   if (!course_id || !lecturer_id) return res.status(400).json({ message: "All fields required" });

//   const sql = "UPDATE courses SET lecturer_id = ? WHERE id = ?";
//   db.query(sql, [lecturer_id, course_id], (err, result) => {
//     if (err) return res.status(500).json({ message: "Error assigning lecturer" });
//     res.json({ message: "✅ Lecturer assigned successfully" });
//   });
// };

// // --- REPORTS (from PRL) ---
// export const getReports = (req, res) => {
//   const sql = `
//     SELECT r.*, u.name AS lecturer_name 
//     FROM reports r 
//     JOIN users u ON r.lecturer_id = u.id
//     ORDER BY r.created_at DESC
//   `;
//   db.query(sql, (err, results) => {
//     if (err) return res.status(500).json({ message: "Server error" });
//     res.json(results);
//   });
// };

// // --- MONITORING ---
// export const getMonitoring = (req, res) => {
//   const sql = `
//     SELECT r.class_name, r.course_name, SUM(r.students_present) AS total_present, SUM(r.total_registered) AS total_students
//     FROM reports r
//     JOIN users u ON r.lecturer_id = u.id
//     GROUP BY r.class_name, r.course_name
//   `;
//   db.query(sql, (err, results) => {
//     if (err) return res.status(500).json({ message: "Server error" });
//     res.json(results);
//   });
// };

// // --- RATING ---
// export const getRating = (req, res) => {
//   const sql = `
//     SELECT r.class_name, r.course_name,
//     ROUND(SUM(r.students_present)/SUM(r.total_registered)*100, 2) AS attendance_percentage
//     FROM reports r
//     JOIN users u ON r.lecturer_id = u.id
//     GROUP BY r.class_name, r.course_name
//   `;
//   db.query(sql, (err, results) => {
//     if (err) return res.status(500).json({ message: "Server error" });
//     res.json(results);
//   });
// };

// // --- CLASSES ---
// export const getClasses = (req, res) => {
//   const sql = "SELECT DISTINCT class_name FROM reports ORDER BY class_name ASC";
//   db.query(sql, (err, results) => {
//     if (err) return res.status(500).json({ message: "Server error" });
//     res.json(results);
//   });
// };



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

// 2️⃣ Monitoring: get attendance per class
// ✅ Monitoring endpoint for PL
app.get("/pl/monitoring", (req, res) => {
  const sql = `
    SELECT 
      class_name, 
      course_name,
      SUM(students_present) AS total_present,
      SUM(total_registered) AS total_registered
    FROM reports
    GROUP BY class_name, course_name
    ORDER BY class_name, course_name
  `;

  db.query(sql, (err, results) => {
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






// Submit lecturer rating
export const submitRating = (req, res) => {
  const { student_id, lecturer_id, course_id, rating, comment } = req.body;

  if (!student_id || !lecturer_id || !course_id || !rating) {
    return res.status(400).json({ message: "All fields required" });
  }

  const sql = `
    INSERT INTO lecturer_ratings (student_id, lecturer_id, course_id, rating, comment)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [student_id, lecturer_id, course_id, rating, comment || null], (err, result) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ message: "Error submitting rating" });
    }
    res.json({ message: "✅ Rating submitted successfully", ratingId: result.insertId });
  });
};

// Get ratings for a lecturer (optional endpoint)
export const getLecturerRatings = async (req, res) => {
  const { lecturer_id } = req.params;

  try {
    const sql = `
      SELECT lr.id, lr.rating, lr.comment, lr.created_at, s.name AS student_name, c.course_name
      FROM lecturer_ratings lr
      JOIN users s ON lr.student_id = s.id
      JOIN courses c ON lr.course_id = c.id
      WHERE lr.lecturer_id = ?
      ORDER BY lr.created_at DESC
    `;
    const [results] = await db.execute(sql, [lecturer_id]);
    res.json(results);
  } catch (err) {
    console.error("DB Error:", err);
    res.status(500).json({ message: "Server error", error: err.sqlMessage });
  }
};

// ✅ Get all students for rating
app.get("/pl/students", (req, res) => {
  const sql = `
    SELECT id AS student_id, name AS student_name, email
    FROM users
    WHERE role = 'student'
    ORDER BY name
  `;
  db.query(sql, (err, results) => {
    if (err) {
      console.error("DB Error fetching students:", err);
      return res.status(500).json({ message: "Server error" });
    }
    // Add default status options for frontend
    const studentsWithStatus = results.map((s) => ({
      ...s,
      statusOptions: ["Active", "Lazy", "Other"],
      selectedStatus: null
    }));
    res.json(studentsWithStatus);
  });
});


// Keep your existing registerUser, loginUser, addReport, etc.

// -------------------- Student Ratings --------------------

// Submit student status ratings
export const submitStudentStatus = async (req, res) => {
  const ratings = req.body; // Expecting [{ student_id, status }, ...]

  if (!Array.isArray(ratings) || ratings.length === 0) {
    return res.status(400).json({ message: "No ratings provided" });
  }

  try {
    const sql = `
      INSERT INTO student_ratings (student_id, status)
      VALUES (?, ?)
      ON DUPLICATE KEY UPDATE status = VALUES(status)
    `;

    for (const r of ratings) {
      if (!r.student_id || !r.status) continue;
      await db.execute(sql, [r.student_id, r.status]);
    }

    res.json({ message: "✅ Student statuses saved successfully" });
  } catch (err) {
    console.error("DB Error:", err);
    res.status(500).json({ message: "Server error", error: err.sqlMessage });
  }
};

// Get all student statuses
export const getStudentStatuses = async (req, res) => {
  try {
    const sql = `
      SELECT u.id AS student_id, u.name AS student_name, u.email,
             IFNULL(sr.status, '') AS selectedStatus
      FROM users u
      LEFT JOIN student_ratings sr ON u.id = sr.student_id
      WHERE u.role = 'student'
      ORDER BY u.name
    `;
    const [results] = await db.execute(sql);

    const statusOptions = ['Active','Lazy','Other'];
    const data = results.map(r => ({ ...r, statusOptions }));
    res.json(data);
  } catch (err) {
    console.error("DB Error:", err);
    res.status(500).json({ message: "Server error", error: err.sqlMessage });
  }
};





// --- Lecturer Rating (PRL -> Lecturer) ---

// Save rating
export const addLecturerRating = async (req, res) => {
  const { lecturer_id, rater_id, rating, comment } = req.body;
  try {
    await req.db.query(
      "INSERT INTO lecturer_ratings (lecturer_id, rater_id, rating, comment) VALUES (?, ?, ?, ?)",
      [lecturer_id, rater_id, rating, comment]
    );
    res.json({ message: "Rating saved successfully" });
  } catch (err) {
    console.error("Error saving rating:", err);
    res.status(500).json({ error: "Error saving rating" });
  }
};

// Fetch ratings with lecturer info
export const getLecturerRating = async (req, res) => {
  try {
    const [rows] = await req.db.query(`
      SELECT lr.id, u.name AS lecturer_name, lr.rating, lr.comment, lr.created_at
      FROM lecturer_ratings lr
      JOIN users u ON lr.lecturer_id = u.id
      WHERE u.role = 'lecturer'
      ORDER BY lr.created_at DESC
    `);
    res.json(rows);
  } catch (err) {
    console.error("Error fetching ratings:", err);
    res.status(500).json({ error: "Error fetching ratings" });
  }
};



app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
