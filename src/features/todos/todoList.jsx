import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, deleteTodo, toggleTodo, editTodo } from './todoSlice';

const TodoList = () => {
  const todos = useSelector((state) => state.todos.list);
  const dispatch = useDispatch();
  const [text, setText] = useState('');
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  const handleAdd = () => {
    if (text.trim()) {
      dispatch(addTodo(text));
      setText('');
    }
  };

  const handleEdit = (todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };

  const handleUpdate = () => {
    if (editText.trim()) {
      dispatch(editTodo({ id: editId, newText: editText }));
      setEditId(null);
      setEditText('');
    }
  };

  return (
    <div className="todo-container">
      <h1>7-oy Imtihon (TODO LIST)</h1>
      <div className="input-section">
        <input
          type="text"
          value={text}
          placeholder="Yangi todo..."
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={handleAdd}>Qushish</button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id} className={todo.done ? 'done' : ''}>
            {editId === todo.id ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={handleUpdate}>update</button>
                <button onClick={() => setEditId(null)}></button>
              </>
            ) : (
              <>
                <span onClick={() => dispatch(toggleTodo(todo.id))}>
                  {todo.text}
                </span>
                <div className="actions">
                  <button onClick={() => handleEdit(todo)}>edit</button>
                  <button onClick={() => dispatch(deleteTodo(todo.id))}>delete</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;