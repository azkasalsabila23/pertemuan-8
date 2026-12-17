
function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>

      <label className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />

        <span>{todo.text}</span>
      </label>

      <button
        className="delete-button"
        onClick={() => deleteTodo(todo.id)}
        title="Hapus tugas"
      >
        Hapus
      </button>

    </div>
  );
}

export default TodoItem;
