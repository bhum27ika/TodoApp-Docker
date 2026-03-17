import { useEffect, useState } from "react";
import { getTodos, createTodo, deleteTodo } from "./api/todoApi.js";

function App() {

  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  // fetch todos
  const loadTodos = async () => {
    const res = await getTodos();
    setTodos(res.data);
  };

  useEffect(() => {
    loadTodos();
  }, []);

  // add todo
  const addTodo = async () => {
    if (!task) return;

    await createTodo(task);
    setTask("");
    loadTodos();
  };

  // delete todo
  const removeTodo = async (id) => {
    await deleteTodo(id);
    loadTodos();
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>ToDo App</h1>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            {todo.task}
            <button onClick={() => removeTodo(todo._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;