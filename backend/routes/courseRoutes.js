import express from 'express';
import { getCourses, getCourseById, createCourse, updateCourse, deleteCourse, getTeacherStats } from '../controllers/courseController.js';
import { protect, teacherOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getCourses)
  .post(protect, teacherOnly, createCourse);

router.get('/teacher/stats', protect, teacherOnly, getTeacherStats);

router.route('/:id')
  .get(getCourseById)
  .put(protect, teacherOnly, updateCourse)
  .delete(protect, teacherOnly, deleteCourse);

export default router;
