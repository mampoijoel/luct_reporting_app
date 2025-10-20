import express from "express";
import * as controller from "./controller.js";

const router = express.Router();

// --- Auth ---
router.post("/register", controller.registerUser);
router.post("/login", controller.loginUser);

// --- Reports ---
router.post("/add-report", controller.addReport);
router.get("/reports", controller.getReports);
router.get("/lecturer-classes/:lecturer", controller.getLecturerClasses);
router.get("/lecturer-monitoring/:lecturer", controller.getLecturerMonitoring);
router.get("/pl/monitoring", controller.getPLMonitoring);
router.get("/pl/class-rating", controller.getPLClassRating);

// --- Courses ---
router.get("/pl/courses", controller.getCourses);
router.post("/pl/courses", controller.addCourse);

// --- Lecturers ---
router.get("/pl/lecturers", controller.getLecturers);
router.post("/pl/assign-lecturer", controller.assignLecturer);

// --- Student Ratings for Lecturers ---
router.post("/student/rate-lecturer", controller.submitRating); // Submit rating
router.get("/pl/ratings", controller.getLecturerRating);       // Get all ratings

// --- Students ---
router.get("/pl/students", controller.getStudents);
router.post("/pl/students/status", controller.submitStudentStatus);
router.get("/pl/students/status", controller.getStudentStatuses);

export default router;












