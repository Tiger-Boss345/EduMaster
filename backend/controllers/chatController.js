const { errors } = require('../utils/errorHandler');

exports.askDoubt = async (req, res) => {
  const { studentId, courseId, question } = req.body;

  if (!studentId || !courseId || !question) {
    throw errors.VALIDATION_ERROR('All fields are required');
  }

  // TODO: Implement AI doubt resolution
  const aiResponse = 'This is an AI-generated response to your doubt. ' + question;

  res.json({
    success: true,
    message: 'Doubt recorded',
    response: aiResponse
  });
};

exports.getUserDoubts = async (req, res) => {
  const { userId } = req.params;

  // TODO: Fetch doubts from database
  const doubts = [];

  res.json({
    success: true,
    doubts
  });
};

exports.resolveDoubt = async (req, res) => {
  const { doubtId } = req.params;
  const { resolution, teacherId } = req.body;

  // TODO: Update doubt status

  res.json({
    success: true,
    message: 'Doubt resolved'
  });
};

exports.getMessages = async (req, res) => {
  const { conversationId } = req.params;

  // TODO: Fetch messages
  const messages = [];

  res.json({
    success: true,
    messages
  });
};
