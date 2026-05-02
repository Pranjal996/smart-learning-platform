import mongoose from 'mongoose';

const quizAttemptSchema = new mongoose.Schema({
  lessonId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  score: {
    type: Number,  // percentage 0-100
    required: true
  },
  passed: {
    type: Boolean,
    required: true
  },
  totalQuestions: Number,
  correctAnswers: Number,
  attemptedAt: {
    type: Date,
    default: Date.now
  }
});

const progressSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  completedLessons: [{
    type: mongoose.Schema.Types.ObjectId
  }],
  progressPercentage: {
    type: Number,
    default: 0
  },
  lastWatchedVideo: {
    type: mongoose.Schema.Types.ObjectId
  },
  quizAttempts: [quizAttemptSchema]
}, { timestamps: true });

export default mongoose.model('Progress', progressSchema);
