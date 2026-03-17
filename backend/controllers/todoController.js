import Todo from "../models/Todo.js";

// Create todo
export const createTodo = async (req, res) => {
  try {
    const todo = new Todo({ task: req.body.task });
    await todo.save();

    res.json(todo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all todos
export const getTodos = async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
};

// Delete todo
export const deleteTodo = async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Todo deleted" });
};