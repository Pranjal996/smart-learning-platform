import Progress from '../models/Progress.js';
import Course from '../models/Course.js';

// Update progress for a specific course (video watch tracking)
export const updateProgress = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { lessonId, isCompleted, lastWatchedVideo } = req.body;
    const studentId = req.user._id;

    // Find the course to calculate total lessons
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    let totalLessons = 0;
    course.modules.forEach(module => {
      totalLessons += module.lessons.length;
    });

    // Find existing progress or create new
    let progress = await Progress.findOne({ studentId, courseId });

    if (!progress) {
      progress = new Progress({
        studentId,
        courseId,
        completedLessons: [],
        progressPercentage: 0,
        quizAttempts: []
      });
    }

    // Handle lesson completion only if lesson has NO quiz (quiz-less lessons use old flow)
    if (lessonId && isCompleted !== undefined) {
      // Find the lesson to check if it has a quiz
      let hasQuiz = false;
      for (const mod of course.modules) {
        const lesson = mod.lessons.find(l => l._id.toString() === lessonId.toString());
        if (lesson) {
          hasQuiz = lesson.quiz && lesson.quiz.length > 0;
          break;
        }
      }

      if (!hasQuiz) {
        // No quiz: use the original mark-complete logic
        if (isCompleted) {
          if (!progress.completedLessons.some(id => id.toString() === lessonId.toString())) {
            progress.completedLessons.push(lessonId);
          }
        } else {
          progress.completedLessons = progress.completedLessons.filter(
            id => id.toString() !== lessonId.toString()
          );
        }
      }
    }

    // Update last watched video
    if (lastWatchedVideo) {
      progress.lastWatchedVideo = lastWatchedVideo;
    }

    // Calculate percentage
    if (totalLessons > 0) {
      progress.progressPercentage = Math.round((progress.completedLessons.length / totalLessons) * 100);
    }

    await progress.save();
    res.json(progress);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Auto-grade and submit a quiz for a lesson — no teacher involvement
export const submitQuiz = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { lessonId, answers } = req.body; // answers: [{ questionIndex, selectedOption }]
    const studentId = req.user._id;

    if (!lessonId || !answers || !Array.isArray(answers)) {
      return res.status(400).json({ message: 'lessonId and answers array are required' });
    }

    // Load course and find the lesson's quiz
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: 'Course not found' });

    let targetLesson = null;
    for (const mod of course.modules) {
      const found = mod.lessons.find(l => l._id.toString() === lessonId.toString());
      if (found) { targetLesson = found; break; }
    }

    if (!targetLesson) return res.status(404).json({ message: 'Lesson not found' });
    if (!targetLesson.quiz || targetLesson.quiz.length === 0) {
      return res.status(400).json({ message: 'This lesson has no quiz' });
    }

    const quiz = targetLesson.quiz;
    const totalQuestions = quiz.length;

    // Auto-grade: compare submitted answers to stored correct answers
    let correctAnswers = 0;
    const breakdown = quiz.map((q, idx) => {
      const submitted = answers.find(a => a.questionIndex === idx);
      const isCorrect = submitted !== undefined && submitted.selectedOption === q.correctAnswer;
      if (isCorrect) correctAnswers++;
      return {
        questionIndex: idx,
        question: q.question,
        difficulty: q.difficulty,
        correctAnswer: q.correctAnswer,
        selectedOption: submitted ? submitted.selectedOption : null,
        isCorrect
      };
    });

    const score = Math.round((correctAnswers / totalQuestions) * 100);
    const PASS_THRESHOLD = 70;
    const passed = score > PASS_THRESHOLD;

    // Persist the attempt
    let progress = await Progress.findOne({ studentId, courseId });
    if (!progress) {
      progress = new Progress({ studentId, courseId, completedLessons: [], progressPercentage: 0, quizAttempts: [] });
    }

    // Add new attempt record (keep history)
    progress.quizAttempts.push({
      lessonId,
      score,
      passed,
      totalQuestions,
      correctAnswers,
      attemptedAt: new Date()
    });

    // Mark lesson complete if passed
    if (passed) {
      if (!progress.completedLessons.some(id => id.toString() === lessonId.toString())) {
        progress.completedLessons.push(lessonId);
      }
    }

    // Recalculate overall progress percentage
    let totalLessons = 0;
    course.modules.forEach(mod => { totalLessons += mod.lessons.length; });
    if (totalLessons > 0) {
      progress.progressPercentage = Math.round((progress.completedLessons.length / totalLessons) * 100);
    }

    await progress.save();

    res.json({
      score,
      passed,
      correctAnswers,
      totalQuestions,
      passThreshold: PASS_THRESHOLD,
      breakdown,
      progress
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all progress for a student across all courses
export const getStudentProgress = async (req, res) => {
  try {
    const studentId = req.user._id;
    const progressList = await Progress.find({ studentId }).populate({
      path: 'courseId',
      select: 'courseTitle thumbnail category teacherId'
    }).populate({
      path: 'courseId.teacherId',
      select: 'name'
    });

    // Calculate aggregate stats
    const totalEnrolled = progressList.length;
    let totalCompletedLessons = 0;
    let averageProgress = 0;

    if (totalEnrolled > 0) {
      const sumPercentage = progressList.reduce((acc, p) => acc + p.progressPercentage, 0);
      averageProgress = Math.round(sumPercentage / totalEnrolled);
      
      progressList.forEach(p => {
        totalCompletedLessons += p.completedLessons.length;
      });
    }

    res.json({
      progressList,
      stats: {
        totalEnrolled,
        totalCompletedLessons,
        averageProgress
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get progress for a specific course
export const getProgressByCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const studentId = req.user._id;

    const progress = await Progress.findOne({ studentId, courseId });
    
    if (progress) {
      res.json(progress);
    } else {
      res.json({
        studentId,
        courseId,
        completedLessons: [],
        progressPercentage: 0,
        lastWatchedVideo: null,
        quizAttempts: []
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
