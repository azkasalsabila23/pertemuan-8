
import { useState } from 'react';
import TodoForm from './components/TodoForm.jsx';
import TodoList from './components/TodoList.jsx';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('Semua');

  // Menambahkan tugas
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    };

    setTodos([...todos, newTodo]);
  };

  // Menandai tugas selesai
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Menghapus tugas
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Menghitung jumlah tugas
  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.completed).length;
  const activeTodos = totalTodos - completedTodos;

  // Filter tugas
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'Aktif') return !todo.completed;
    if (filter === 'Selesai') return todo.completed;
    return true;
  });

  return (
    <div className="page">
      <div className="todo-container">

        <header className="header">
          <p className="eyebrow">DAFTAR AKTIVITAS</p>
          <h1>To-Do List</h1>
          <p className="subtitle">
            Catat tugasmu dan selesaikan satu per satu.
          </p>
        </header>

        <TodoForm addTodo={addTodo} />

        <div className="stats">
          <div className="stat-card">
            <h2>{totalTodos}</h2>
            <p>Total tugas</p>
          </div>

          <div className="stat-card">
            <h2>{completedTodos}</h2>
            <p>Tugas selesai</p>
          </div>

          <div className="stat-card">
            <h2>{activeTodos}</h2>
            <p>Belum selesai</p>
          </div>
        </div>

        <section className="task-section">
          <div className="task-header">
            <h2>Daftar tugas</h2>

            <div className="filter-buttons">
              {['Semua', 'Aktif', 'Selesai'].map((item) => (
                <button
                  key={item}
                  className={filter === item ? 'active' : ''}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <TodoList
            todos={filteredTodos}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
          />
        </section>

        <footer className="footer">
          Kelola waktumu dengan lebih teratur.
        </footer>

      </div>
    </div>
  );
}

export default App;
