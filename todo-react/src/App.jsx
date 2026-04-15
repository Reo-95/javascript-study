import { useState } from 'react';
import './App.css';

function TodoItem({ task, onToggle, onDelete }) {
  return (
    <li className={task.done ? 'done' : ''}>
      <span>{task.text}</span>
      <button className="done-btn" onClick={onToggle}>✔️</button>
      <button className="delete-btn" onClick={onDelete}>🗑️</button>
    </li>
  );
}

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  function addTask() {
    if (input.trim() === '') return;
    setTasks([...tasks, { text: input.trim(), done: false }]);
    setInput('');
  }

  function toggleDone(index) {
    setTasks(tasks.map((task, i) =>
      i === index ? { ...task, done: !task.done } : task
    ));
  }

  function deleteTask(index) {
    setTasks(tasks.filter((_, i) => i !== index));
  }

  return (
    <div className="container">
      <h1>Todoアプリ</h1>

      <div className="input-row">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
          placeholder="タスクを入力..."
        />
        <button className="add-btn" onClick={addTask}>追加</button>
      </div>

      {tasks.length === 0 ? (
        <p className="empty">タスクがありません</p>
      ) : (
        <ul>
          {tasks.map((task, index) => (
            <TodoItem
              key={index}
              task={task}
              onToggle={() => toggleDone(index)}
              onDelete={() => deleteTask(index)}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
