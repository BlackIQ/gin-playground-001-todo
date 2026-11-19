import { useState, useEffect } from "react";

import { listTodos } from "./api/todo";
import type { TodoInterface } from "./types/todo";

import TodoCard from "./components/todo.card";
import CreateModal from "./components/create.modal";
import UpdateModal from "./components/update.modal";

import { useAuth } from "./contexts/auth.context";

import LoginPage from "./pages/index";
import RegisterPage from "./pages/register";

function App() {
  const { isAuthenticated, logout } = useAuth();

  const [authPage, setAuthPage] = useState<"login" | "register">("login");

  const [todos, setTodos] = useState<TodoInterface[]>([]);
  const [currentTodo, setCurrentTodo] = useState<TodoInterface | null>(null);

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Create modal
  const [openCreate, setOpenCreate] = useState<boolean>(false);

  // Update modal
  const [openUpdate, setOpenUpdate] = useState<boolean>(false);

  const getTodos = async () => {
    setError(null);
    try {
      const data = await listTodos();
      setTodos(data);
    } catch {
      setError("Failed to fetch todos");
      console.error("Failed to fetch todos");
    } finally {
      setLoading(false);
    }
  };

  const openUpdateModal = (todo: TodoInterface) => {
    setCurrentTodo(todo);
    setOpenUpdate(true);
  };

  // useEffect(() => {
  //   getTodos();
  // }, []);

  useEffect(() => {
    if (isAuthenticated) {
      setLoading(true);
      getTodos();
    } else {
      setTodos([]);
      setLoading(false);
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return authPage === "login" ? (
      <LoginPage onRegister={() => setAuthPage("register")} />
    ) : (
      <RegisterPage onLogin={() => setAuthPage("login")} />
    );
  }

  return (
    <div className="container py-4">
      <h1 className="mb-2">Gin and React</h1>
      <p className="text-muted mb-4">
        If you are at this page it means you executed the binary file generated
        with <b>Gin</b>.
      </p>

      {error && (
        <div className="alert alert-danger d-flex justify-content-between align-items-center">
          <span>{error}</span>
          <button
            type="button"
            className="btn-close"
            onClick={() => setError(null)}
          />
        </div>
      )}

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading Todos...</p>
        </div>
      ) : (
        <>
          <div className="d-flex justify-content-between align-items-center mb-5">
            <div>
              <button
                className="btn btn-primary"
                onClick={() => setOpenCreate(true)}
              >
                + New Todo
              </button>
            </div>
            <div>
              <button className="btn btn-danger" onClick={logout}>
                Logout
              </button>
            </div>
          </div>

          {todos.length === 0 ? (
            <div className="text-center text-muted py-5">No Todos yet!</div>
          ) : (
            <div className="row g-3">
              {todos.map((todo) => (
                <TodoCard
                  key={todo.id}
                  todo={todo}
                  getTodos={getTodos}
                  openUpdateModal={() => openUpdateModal(todo)}
                  setError={setError}
                />
              ))}
            </div>
          )}
        </>
      )}

      {openCreate && (
        <CreateModal
          getTodos={getTodos}
          setError={setError}
          setOpenCreate={setOpenCreate}
        />
      )}

      {openUpdate && currentTodo && (
        <UpdateModal
          getTodos={getTodos}
          setError={setError}
          setOpenUpdate={setOpenUpdate}
          currentTodo={currentTodo}
          setCurrentTodo={setCurrentTodo}
        />
      )}
    </div>
  );
}

export default App;
