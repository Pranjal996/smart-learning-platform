import Course from '../models/Course.js';
import Progress from '../models/Progress.js';

export const getCourses = async (req, res) => {
  try {
    const { category, search } = req.query;
    
    let query = {};
    if (category) {
      query.category = category;
    }
    if (search) {
      query.courseTitle = { $regex: search, $options: 'i' };
    }

    const courses = await Course.find(query).populate('teacherId', 'name');
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate('teacherId', 'name');
    
    if (course) {
      res.json(course);
    } else {
      res.status(404).json({ message: 'Course not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createCourse = async (req, res) => {
  try {
    const { courseTitle, description, category, difficulty, thumbnail, modules } = req.body;

    const course = new Course({
      courseTitle,
      description,
      category,
      difficulty,
      thumbnail,
      modules,
      teacherId: req.user._id
    });

    const createdCourse = await course.save();
    res.status(201).json(createdCourse);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateCourse = async (req, res) => {
  try {
    const { courseTitle, description, category, difficulty, thumbnail, modules } = req.body;

    const course = await Course.findById(req.params.id);

    if (course) {
      // Check if the current user is the teacher of this course
      if (course.teacherId.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: 'Not authorized to update this course' });
      }

      course.courseTitle = courseTitle || course.courseTitle;
      course.description = description || course.description;
      course.category = category || course.category;
      course.difficulty = difficulty || course.difficulty;
      course.thumbnail = thumbnail || course.thumbnail;
      course.modules = modules || course.modules;

      const updatedCourse = await course.save();
      res.json(updatedCourse);
    } else {
      res.status(404).json({ message: 'Course not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (course) {
      if (course.teacherId.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: 'Not authorized to delete this course' });
      }

      await Course.deleteOne({ _id: course._id });
      // Also delete related progress records
      await Progress.deleteMany({ courseId: course._id });
      
      res.json({ message: 'Course removed' });
    } else {
      res.status(404).json({ message: 'Course not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get stats for a teacher's dashboard
export const getTeacherStats = async (req, res) => {
  try {
    const courses = await Course.find({ teacherId: req.user._id });
    const courseIds = courses.map(c => c._id);
    
    // Count total students enrolled in these courses
    const enrollments = await Progress.find({ courseId: { $in: courseIds } });
    
    // Calculate total lessons and videos uploaded
    let totalModules = 0;
    let totalLessons = 0;
    
    courses.forEach(course => {
      totalModules += course.modules.length;
      course.modules.forEach(module => {
        totalLessons += module.lessons.length;
      });
    });

    // Count unique students
    const uniqueStudents = [...new Set(enrollments.map(e => e.studentId.toString()))].length;

    res.json({
      totalCourses: courses.length,
      totalStudents: uniqueStudents,
      totalModules,
      totalLessons,
      myCourses: courses
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
