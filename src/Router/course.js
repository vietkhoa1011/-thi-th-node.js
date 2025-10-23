import express from "express";

import {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    deleteCourse
}
    from "../Controller/courseController.js";

const course = express.Router();

course.get("/", getAllCourses);
course.get("/:id", getCourseById);
course.post("/", createCourse);
course.put("/:id", updateCourse);
course.delete("/:id", deleteCourse);
export default course;