import { createSlice } from '@reduxjs/toolkit';

export const savedSlice = createSlice({
  name: 'bookmark',
  initialState: { books: [] },
  reducers: {
    toggleSave: (state, action) => {
      const book = action.payload;
      const index = state.books.findIndex(b => b.id === book.id);

      if (index >= 0) {
        state.books.splice(index, 1);
      } else {
        state.books.push(book);
      }
    },
  },
});

export const { toggleSave } = savedSlice.actions;
export default savedSlice.reducer;
