const mongoose = require('mongoose');

const testSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  instructor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  totalQuestions: {
    type: Number,
    required: true
  },
  duration: {
    type: Number, // in minutes
    required: true
  },
  passingScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  questions: [
    {
      _id: mongoose.Schema.Types.ObjectId,
      type: { type: String, enum: ['mcq', 'short-answer', 'essay'], required: true },
      question: String,
      options: [String],
      correctAnswer: String,
      explanation: String,
      marks: { type: Number, default: 1 },
      order: Number
    }
  ],
  attempts: [{
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    score: Number,
    totalMarks: Number,
    answers: [{
      questionId: mongoose.Schema.Types.ObjectId,
      answer: String,
      isCorrect: Boolean
    }],
    startedAt: Date,
    submittedAt: Date,
    timeTaken: Number // in seconds
  }],
  leaderboard: [
    {
      studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      score: Number,
      attempts: Number,
      lastAttemptDate: Date
    }
  ],
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model('Test', testSchema);
