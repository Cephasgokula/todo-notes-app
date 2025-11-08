export default function TodoItem({ todo, toggle, remove }) {
  return (
    <li className="flex justify-between items-center p-2 bg-white rounded shadow">
      <div>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggle(todo._id, todo.completed)}
          className="mr-2"
        />
        <span className={todo.completed ? "line-through text-gray-500" : ""}>
          {todo.title}
        </span>
      </div>
      <button onClick={() => remove(todo._id)} className="text-red-500">🗑️</button>
    </li>
  );
}
