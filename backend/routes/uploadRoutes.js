import express from 'express';
import { upload } from '../middleware/upload.js';
import { protect, teacherOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/thumbnail', protect, teacherOnly, upload.single('thumbnail'), (req, res) => {
  if (req.file) {
    res.json({
      message: 'Thumbnail uploaded',
      filePath: `/uploads/thumbnails/${req.file.filename}`
    });
  } else {
    res.status(400).json({ message: 'No file uploaded' });
  }
});

router.post('/video', protect, teacherOnly, upload.single('video'), (req, res) => {
  if (req.file) {
    res.json({
      message: 'Video uploaded',
      filePath: `/uploads/videos/${req.file.filename}`
    });
  } else {
    res.status(400).json({ message: 'No file uploaded' });
  }
});

export default router;
