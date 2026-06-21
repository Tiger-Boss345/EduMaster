const Course = require('../models/Course');
const { errors } = require('../utils/errorHandler');

exports.getAllCourses = async (req, res) => {
  const { category, level, search, page = 1, limit = 10 } = req.query;

  const query = { status: 'published' };
  if (category) query.category = category;
  if (level) query.level = level;
  if (search) query.title = { $regex: search, $options: 'i' };

  const courses = await Course.find(query)
    .populate('instructor', 'firstName lastName profilePicture')
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .sort({ createdAt: -1 });

  const total = await Course.countDocuments(query);

  res.json({
    success: true,
    courses,
    pagination: {
      total,
      pages: Math.ceil(total / limit),
      currentPage: page
    }
  });
};

exports.getCourseById = async (req, res) => {
  const { courseId } = req.params;

  const course = await Course.findById(courseId)
    .populate('instructor', 'firstName lastName profilePicture bio')
    .populate('rating.reviews.studentId', 'firstName lastName profilePicture');

  if (!course) {
    throw errors.NOT_FOUND('Course not found');
  }

  res.json({
    success: true,
    course
  });
};

exports.createCourse = async (req, res) => {
  const { title, description, category, level, price, instructor } = req.body;

  if (!title || !description || !category || !price || !instructor) {
    throw errors.VALIDATION_ERROR('All required fields must be provided');
  }

  const course = new Course({
    title,
    description,
    category,
    level,
    price,
    instructor
  });

  await course.save();

  res.status(201).json({
    success: true,
    message: 'Course created successfully',
    course
  });
};

exports.updateCourse = async (req, res) => {
  const { courseId } = req.params;
  const updates = req.body;

  const course = await Course.findByIdAndUpdate(courseId, updates, { new: true, runValidators: true });

  if (!course) {
    throw errors.NOT_FOUND('Course not found');
  }

  res.json({
    success: true,
    message: 'Course updated successfully',
    course
  });
};

exports.deleteCourse = async (req, res) => {
  const { courseId } = req.params;

  const course = await Course.findByIdAndDelete(courseId);

  if (!course) {
    throw errors.NOT_FOUND('Course not found');
  }

  res.json({
    success: true,
    message: 'Course deleted successfully'
  });
};

exports.enrollCourse = async (req, res) => {
  const { courseId } = req.params;
  const { studentId } = req.body;

  const course = await Course.findById(courseId);

  if (!course) {
    throw errors.NOT_FOUND('Course not found');
  }

  const alreadyEnrolled = course.students.some(s => s.studentId.toString() === studentId);
  if (alreadyEnrolled) {
    throw errors.CONFLICT('Already enrolled in this course');
  }

  course.students.push({ studentId });
  await course.save();

  res.status(201).json({
    success: true,
    message: 'Enrolled successfully'
  });
};

exports.getCourseProgress = async (req, res) => {
  const { courseId } = req.params;
  const { studentId } = req.query;

  const course = await Course.findById(courseId);

  if (!course) {
    throw errors.NOT_FOUND('Course not found');
  }

  const student = course.students.find(s => s.studentId.toString() === studentId);

  if (!student) {
    throw errors.NOT_FOUND('Student not enrolled in this course');
  }

  res.json({
    success: true,
    progress: student.progress,
    completed: student.completed
  });
};

exports.addReview = async (req, res) => {
  const { courseId } = req.params;
  const { studentId, rating, comment } = req.body;

  const course = await Course.findById(courseId);

  if (!course) {
    throw errors.NOT_FOUND('Course not found');
  }

  course.rating.reviews.push({ studentId, rating, comment });
  course.rating.count += 1;
  course.rating.average = (course.rating.average + rating) / 2;

  await course.save();

  res.json({
    success: true,
    message: 'Review added successfully'
  });
};
