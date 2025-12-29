import { useEffect, useState } from "react";
import api from "../api/api";

interface Todo {
  _id: string;
  title: string;
  completed: boolean;
}

const TodoPage = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");

  const fetchTodos = async () => {
    const res = await api.get("/todos");
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!title.trim()) return;

    const res = await api.post("/todos", { title });
    setTodos([res.data, ...todos]);
    setTitle("");
  };

  const toggleTodo = async (id: string, completed: boolean) => {
    const res = await api.put(`/todos/${id}`, { completed });
    setTodos(todos.map((t) => (t._id === id ? res.data : t)));
  };

  const deleteTodo = async (id: string) => {
    await api.delete(`/todos/${id}`);
    setTodos(todos.filter((t) => t._id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white">
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white">
        <div className="max-w-xl mx-auto p-6">
          <h1 className="text-2xl font-bold mb-4">My Todos</h1>

          <div className="flex gap-2 mb-4">
            <input
              className="border p-2 flex-1"
              placeholder="New task..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <button
              onClick={addTodo}
              className="bg-blue-600 text-white px-4 rounded"
            >
              Add
            </button>
          </div>

          <ul className="space-y-2">
            {todos.map((todo) => (
              <li
                key={todo._id}
                className="flex justify-between items-center border p-2 rounded"
              >
                <span
                  className={`cursor-pointer ${
                    todo.completed ? "line-through text-gray-400" : ""
                  }`}
                  onClick={() => toggleTodo(todo._id, !todo.completed)}
                >
                  {todo.title}
                </span>

                <button
                  onClick={() => deleteTodo(todo._id)}
                  className="text-red-500"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TodoPage;
