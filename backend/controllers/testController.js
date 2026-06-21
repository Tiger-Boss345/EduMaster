const Test = require('../models/Test');
const { errors } = require('../utils/errorHandler');

exports.getAllTests = async (req, res) => {
  const { courseId, page = 1, limit = 10 } = req.query;

  const query = { status: 'published' };
  if (courseId) query.course = courseId;

  const tests = await Test.find(query)
    .populate('instructor', 'firstName lastName')
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .sort({ createdAt: -1 });

  const total = await Test.countDocuments(query);

  res.json({
    success: true,
    tests,
    pagination: { total, pages: Math.ceil(total / limit), currentPage: page }
  });
};

exports.getTestById = async (req, res) => {
  const { testId } = req.params;

  const test = await Test.findById(testId)
    .populate('instructor', 'firstName lastName')
    .select('-attempts');

  if (!test) {
    throw errors.NOT_FOUND('Test not found');
  }

  res.json({
    success: true,
    test
  });
};

exports.createTest = async (req, res) => {
  const { title, description, course, instructor, totalQuestions, duration, passingScore, questions } = req.body;

  if (!title || !course || !instructor || !totalQuestions || !duration) {
    throw errors.VALIDATION_ERROR('All required fields must be provided');
  }

  const test = new Test({
    title,
    description,
    course,
    instructor,
    totalQuestions,
    duration,
    passingScore: passingScore || 60,
    questions
  });

  await test.save();

  res.status(201).json({
    success: true,
    message: 'Test created successfully',
    test
  });
};

exports.submitTest = async (req, res) => {
  const { testId } = req.params;
  const { studentId, answers, timeTaken } = req.body;

  const test = await Test.findById(testId);

  if (!test) {
    throw errors.NOT_FOUND('Test not found');
  }

  let score = 0;
  const processedAnswers = answers.map(answer => {
    const question = test.questions.find(q => q._id.toString() === answer.questionId);
    const isCorrect = question && question.correctAnswer === answer.answer;
    if (isCorrect) score += question.marks;
    return { ...answer, isCorrect };
  });

  const attempt = {
    studentId,
    score,
    totalMarks: test.questions.reduce((sum, q) => sum + q.marks, 0),
    answers: processedAnswers,
    startedAt: new Date(),
    submittedAt: new Date(),
    timeTaken
  };

  test.attempts.push(attempt);
  await test.save();

  res.json({
    success: true,
    message: 'Test submitted successfully',
    result: {
      score: attempt.score,
      totalMarks: attempt.totalMarks,
      percentage: (attempt.score / attempt.totalMarks) * 100,
      passed: (attempt.score / attempt.totalMarks) * 100 >= test.passingScore
    }
  });
};

exports.getTestResults = async (req, res) => {
  const { testId } = req.params;
  const { studentId } = req.query;

  const test = await Test.findById(testId);

  if (!test) {
    throw errors.NOT_FOUND('Test not found');
  }

  const attempts = test.attempts.filter(a => a.studentId.toString() === studentId);

  res.json({
    success: true,
    attempts
  });
};

exports.getLeaderboard = async (req, res) => {
  const { testId } = req.params;

  const test = await Test.findById(testId)
    .populate('attempts.studentId', 'firstName lastName profilePicture');

  if (!test) {
    throw errors.NOT_FOUND('Test not found');
  }

  const leaderboard = test.attempts
    .sort((a, b) => b.score - a.score)
    .slice(0, 100)
    .map((attempt, index) => ({
      rank: index + 1,
      ...attempt
    }));

  res.json({
    success: true,
    leaderboard
  });
};
