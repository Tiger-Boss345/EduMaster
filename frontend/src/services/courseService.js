import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

const courseService = {
  getAllCourses: async (params) => {
    const response = await axios.get(`${API_URL}/courses`, { params });
    return response.data;
  },

  getCourseById: async (courseId) => {
    const response = await axios.get(`${API_URL}/courses/${courseId}`);
    return response.data;
  },

  enrollCourse: async (courseId, studentId) => {
    const response = await axios.post(`${API_URL}/courses/${courseId}/enroll`, { studentId });
    return response.data;
  },

  getCourseProgress: async (courseId, studentId) => {
    const response = await axios.get(`${API_URL}/courses/${courseId}/progress`, { params: { studentId } });
    return response.data;
  },

  addReview: async (courseId, reviewData) => {
    const response = await axios.post(`${API_URL}/courses/${courseId}/review`, reviewData);
    return response.data;
  }
};

export default courseService;
