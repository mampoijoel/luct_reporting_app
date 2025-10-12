// import express from "express";
// import { registerUser, loginUser, addReport,   getLecturers, getCourses, addCourse, assignLecturer,
//   getReports, getMonitoring, getRating, getClasses,submitRating, getLecturerRatings } from "./controllers.js";

// const router = express.Router();

// router.post("/register", registerUser);
// router.post("/login", loginUser);
// router.post("/LecturerForm", addReport);

// // --- Program Leader routes ---
// router.get("/pl/lecturers", getLecturers);
// router.get("/pl/courses", getCourses);
// router.post("/pl/courses", addCourse);
// router.post("/pl/assign-lecturer", assignLecturer);
// router.get("/pl/reports", getReports);
// router.get("/pl/monitoring", getMonitoring);
// router.get("/pl/rating", getRating);
// router.get("/pl/classes", getClasses);
// // PRL Routes
// router.get("/prl/courses", getCourses);
// router.get("/prl/reports", getReports);
// router.post("/prl/reports/feedback", addFeedback);
// router.get("/prl/monitoring", getMonitoring);
// router.get("/prl/rating", getRating);  // use existing getRating
// router.get("/prl/classes", getClasses);

// // Student submits rating
// router.post("/submit-rating", submitRating);

// // Get ratings for a lecturer
// router.get("/ratings/:lecturer_id", getLecturerRatings);


// export default router;

// backend/routes.js
import express from "express";
import {
  registerUser,
  loginUser,
  addReport,
  getLecturers,
  getCourses,
  addCourse,
  assignLecturer,
  getReports,
  getMonitoring,
  getRating,
  getClasses,
  submitRating,
  getLecturerRatings,
  submitStudentStatus,
  getStudentStatuses,addLecturerRating, getLecturerRating
} from "./controllers.js";

const router = express.Router();

// --- Existing routes ---
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/LecturerForm", addReport);

// Program Leader / PRL routes (existing)
router.get("/pl/lecturers", getLecturers);
router.get("/pl/courses", getCourses);
router.post("/pl/courses", addCourse);
router.post("/pl/assign-lecturer", assignLecturer);
router.get("/pl/reports", getReports);
router.get("/pl/monitoring", getMonitoring);
router.get("/pl/rating", getRating);
router.get("/pl/classes", getClasses);

// Student rating routes
router.post("/submit-rating", submitRating);
router.get("/ratings/:lecturer_id", getLecturerRatings);

// -------------------- New Student Status Routes --------------------
router.get("/student-statuses", getStudentStatuses);
router.post("/submit-student-status", submitStudentStatus);

// --- Lecturer Ratings ---
router.post("/pl/rating", addLecturerRating);
router.get("/pl/rating", getLecturerRating);

export default router;
