import express from 'express';
import { updateProgress, getStudentProgress, getProgressByCourse, submitQuiz } from '../controllers/progressController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/:courseId', protect, updateProgress);
router.post('/:courseId/quiz', protect, submitQuiz);
router.get('/', protect, getStudentProgress);
router.get('/:courseId', protect, getProgressByCourse);

export default router;
