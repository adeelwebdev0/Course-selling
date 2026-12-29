import express from "express";

import {
  createCourse,
  updateCourse,
  deleteCourse,
  getCourse,
  courseDetails,
} from "../controllers/courseController.js";
const router = express.Router();
router.post("/create", createCourse);
router.put("/update/:courseId", updateCourse);
router.delete("/delete/:courseId", deleteCourse);
router.get("/fetch", getCourse);
router.get("/:courseId", courseDetails);
export default router;
