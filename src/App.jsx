import { useRef, useState } from 'react';
import './App.css';

function App() {
  const [todoInput, updateTodoInput] = useState('');
  const [todoList, updateTodo] = useState([
    { id: 1, text: 'learn js'},
    { id: 2, text: 'learn react'},
  ]);
  const nextIdRef = useRef(3);

  function addNewTodo() {
    const task = todoInput.trim();

    if (!task) {
      alert('Please enter a task');
      return;
    }

    const newTodo = {
      id: nextIdRef.current,
      text: task,
    };

    nextIdRef.current += 1;
    updateTodo((currentTodos) => [...currentTodos, newTodo]);
    updateTodoInput('');
  }

  function deleteTodo(id) {
    updateTodo((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
  }

  return (
    <div className="container mt-5 w-50">
      <h3 className="text-center mb-4">Todo App Using React</h3>
      <div className="input-group mb-3">
        <input
          className="form-control" placeholder="Enter a task"
          onChange={(e) => updateTodoInput(e.target.value)}
          type="text"
          value={todoInput}
        />
        <button className="btn btn-primary" type="button" onClick={addNewTodo}>
          Add
        </button>
      </div>

      <ul className="list-group mt-4">
        {todoList.map((todo) => (
          <li className="list-group-item" key={todo.id}>
            <p>{todo.text}</p>
            <button className="btn" type="button" onClick={() => deleteTodo(todo.id)}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;