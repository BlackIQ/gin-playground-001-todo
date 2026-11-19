import type React from "react";

import { deleteTodo } from "../api/todo";
import type { TodoInterface } from "../types/todo";

function TodoCard({
  todo,
  getTodos,
  openUpdateModal,
  setError,
}: {
  todo: TodoInterface;
  getTodos: () => Promise<void>;
  openUpdateModal: React.Dispatch<React.SetStateAction<TodoInterface | null>>;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
}) {
  const handleDelete = async (id: string) => {
    const confirmed = window.confirm("Are you sure?");
    if (!confirmed) return;

    try {
      await deleteTodo(id);
      await getTodos();
    } catch {
      setError("Error deleting todo");
      console.error("Error deleting todo");
    }
  };

  return (
    <div key={todo.id} className="col-12 col-md-6 col-lg-4 col-xl-3">
      <div className="card h-100 shadow-sm">
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{todo.title}</h5>
          <p className="card-text flex-grow-1">{todo.details}</p>
          <div className="d-flex gap-2 mt-auto">
            <button
              className="btn btn-sm btn-outline-primary"
              onClick={() => openUpdateModal(todo)}
            >
              Edit
            </button>
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => handleDelete(todo.id)}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TodoCard;
