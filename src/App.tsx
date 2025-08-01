import { useEffect, useState } from "react";
import TodoItem from "./components/TodoItem";
import TodoForm from "./components/TodoForm";
import type { Todo } from "./types/todo";
import { v4 as uuidv4 } from "uuid";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("todos");
    if (stored) setTodos(JSON.parse(stored));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    const newTodo: Todo = { id: uuidv4(), text, completed: false };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-tr from-indigo-100 via-white to-blue-100 flex items-center justify-center px-4">
      <div className="w-full max-w-lg bg-white shadow-xl rounded-xl p-8 space-y-6">
        <h1 className="text-3xl font-bold text-center text-indigo-600">
          📝 To-Do List
        </h1>

        <TodoForm onAdd={addTodo} />

        <div className="text-sm text-gray-600 text-center">
          Total: {todos.length} | ✅ Completed: {completedCount} | ⏳ Pending:{" "}
          {todos.length - completedCount}
        </div>

        <div className="max-h-96 overflow-y-auto scrollbar-thin pr-2">
          {todos.length === 0 ? (
            <p className="text-gray-400 text-center mt-6">
              No tasks yet. Start by adding one!
            </p>
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
