import axios from "axios";

const API = "http://localhost:5000/api/todos";

export const getTodos = () => axios.get(API);

export const createTodo = (task) =>
  axios.post(API, { task });

export const deleteTodo = (id) =>
  axios.delete(`${API}/${id}`);