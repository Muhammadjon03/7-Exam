import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  list: JSON.parse(localStorage.getItem('todos')) || [],
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.list.push({ id: Date.now(), text: action.payload, done: false });
      localStorage.setItem('todos', JSON.stringify(state.list));
    },
    deleteTodo: (state, action) => {
      state.list = state.list.filter(t => t.id !== action.payload);
      localStorage.setItem('todos', JSON.stringify(state.list));
    },
    toggleTodo: (state, action) => {
      const todo = state.list.find(t => t.id === action.payload);
      if (todo) todo.done = !todo.done;
      localStorage.setItem('todos', JSON.stringify(state.list));
    },
    editTodo: (state, action) => {
      const { id, newText } = action.payload;
      const todo = state.list.find(t => t.id === id);
      if (todo) todo.text = newText;
      localStorage.setItem('todos', JSON.stringify(state.list));
    },
  },
});

export const { addTodo, deleteTodo, toggleTodo, editTodo } = todoSlice.actions;
export default todoSlice.reducer;