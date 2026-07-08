import { useState } from "react";

function Todo() {
  const [todos, setTodos] = useState(["Eat", "Sleep", "Code"]);
  const [newTodo, setNewTodo] = useState("");

  const addTodo = () => {
    if (newTodo.trim() === "") return;

    setTodos([...todos, newTodo]);
    setNewTodo("");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-center mb-6">
        Todo List
      </h1>

      {/* Input */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Enter a todo..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          className="flex-1 border rounded-lg p-2"
        />

        <button
          onClick={addTodo}
          className="bg-blue-600 text-white px-4 rounded-lg hover:bg-blue-700"
        >
          Add
        </button>
      </div>

      {/* Todo List */}
      <ul className="space-y-3">
        {todos.map((todo, index) => (
          <li
            key={index}
            className="flex items-center gap-3 bg-white p-3 rounded-lg shadow"
          >
            <input type="checkbox" />
            <p>{todo}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;