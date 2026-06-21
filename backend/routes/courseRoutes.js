const express = require('express');
const courseController = require('../controllers/courseController');
const { asyncHandler } = require('../utils/errorHandler');

const router = express.Router();

router.get('/', asyncHandler(courseController.getAllCourses));
router.get('/:courseId', asyncHandler(courseController.getCourseById));
router.post('/create', asyncHandler(courseController.createCourse));
router.put('/:courseId', asyncHandler(courseController.updateCourse));
router.delete('/:courseId', asyncHandler(courseController.deleteCourse));
router.post('/:courseId/enroll', asyncHandler(courseController.enrollCourse));
router.get('/:courseId/progress', asyncHandler(courseController.getCourseProgress));
router.post('/:courseId/review', asyncHandler(courseController.addReview));

module.exports = router;
