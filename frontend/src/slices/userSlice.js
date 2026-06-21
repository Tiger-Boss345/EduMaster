import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: {
    enrolledCourses: [],
    progress: {},
    bookmarks: [],
    wishlist: []
  },
  reducers: {
    addEnrolledCourse: (state, action) => {
      state.enrolledCourses.push(action.payload);
    },
    updateProgress: (state, action) => {
      const { courseId, progress } = action.payload;
      state.progress[courseId] = progress;
    },
    addBookmark: (state, action) => {
      state.bookmarks.push(action.payload);
    },
    removeBookmark: (state, action) => {
      state.bookmarks = state.bookmarks.filter(b => b !== action.payload);
    },
    addToWishlist: (state, action) => {
      state.wishlist.push(action.payload);
    },
    removeFromWishlist: (state, action) => {
      state.wishlist = state.wishlist.filter(w => w !== action.payload);
    }
  }
});

export const { addEnrolledCourse, updateProgress, addBookmark, removeBookmark, addToWishlist, removeFromWishlist } = userSlice.actions;
export default userSlice.reducer;
