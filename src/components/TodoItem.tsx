import type { Todo } from "../types/todo";

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete }: Props) {
  return (
    <div className="flex justify-between items-center bg-gray-50 hover:bg-gray-100 p-3 rounded-lg shadow-sm transition mb-2">
      <span
        onClick={() => onToggle(todo.id)}
        className={`cursor-pointer flex-1 text-lg ${
          todo.completed ? "line-through text-gray-400" : "text-gray-800"
        }`}
      >
        {todo.text}
      </span>
      <button
        onClick={() => onDelete(todo.id)}
        className="ml-4 px-3 py-1 bg-red-400 text-white rounded hover:bg-red-500 transition"
      >
        ❌
      </button>
    </div>
  );
}
