import { useEffect, useState } from "react";
import API from "../api/api";
import TodoItem from "../components/TodoItem";

export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  const fetchTodos = async () => {
    try {
      const res = await API.get("/todos");
      // The API returns { todos: [...] }, so we need to access the 'todos' property.
      setTodos(res.data.todos || []); 
    } catch (error) {
      console.error("Failed to fetch todos:", error);
      setTodos([]); // Ensure todos is always an array, even on error
    }
  };

  const addTodo = async () => {
    if (!newTodo.trim()) return;
    await API.post("/todos", { title: newTodo });
    setNewTodo("");
    fetchTodos(); // Re-fetch the list to show the new todo
  };

  const toggleComplete = async (id, completed) => {
    await API.put(`/todos/${id}`, { completed: !completed });
    fetchTodos(); // Re-fetch to show the updated state
  };

  const deleteTodo = async (id) => {
    await API.delete(`/todos/${id}`);
    fetchTodos(); // Re-fetch to remove the todo from the list
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Your Tasks</h2>
      <div className="flex gap-2 mb-4">
        <input
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add new task..."
          className="flex-1 border p-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        <button onClick={addTodo} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">Add</button>
      </div>
      <ul className="space-y-2">
        {todos.length > 0 ? (
          todos.map((t) => (
            <TodoItem key={t._id} todo={t} toggle={toggleComplete} remove={deleteTodo} />
          ))
        ) : (
          <p className="text-gray-500">No tasks yet. Add one above!</p>
        )}
      </ul>
    </div>
  );
}