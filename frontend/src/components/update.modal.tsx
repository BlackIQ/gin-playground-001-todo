import type React from "react";

import { useEffect, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

import { updateTodo } from "../api/todo";
import type { TodoInterface, UpdateTodoInterface } from "../types/todo";

function UpdateModal({
  getTodos,
  currentTodo,
  setOpenUpdate,
  setCurrentTodo,
  setError,
}: {
  getTodos: () => Promise<void>;
  currentTodo: TodoInterface;
  setOpenUpdate: React.Dispatch<React.SetStateAction<boolean>>;
  setCurrentTodo: React.Dispatch<React.SetStateAction<TodoInterface | null>>;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
}) {
  const [updateLoading, setUpdateLoading] = useState(false);

  const {
    register: registerUpdate,
    handleSubmit: handleSubmitUpdate,
    reset: resetUpdate,
    formState: { errors: errorsUpdate, dirtyFields: dirtyUpdate },
  } = useForm<UpdateTodoInterface>();

  const onSubmitUpdate: SubmitHandler<UpdateTodoInterface> = async (data) => {
    if (!currentTodo) return;

    setUpdateLoading(true);
    setError(null);

    try {
      await updateTodo(currentTodo.id, data);
      resetUpdate();
      setOpenUpdate(false);
      setCurrentTodo(null);
      await getTodos();
    } catch {
      setError("Error updating todo");
      console.error("Error updating todo");
    } finally {
      setUpdateLoading(false);
    }
  };

  const renderFieldError = (
    error: { message?: string } | undefined,
    isDirty: boolean | undefined,
  ) => {
    if (error) {
      return <span className="text-danger small">{error.message}</span>;
    }
    if (isDirty) {
      return <span className="text-success small">Looks good!</span>;
    }
    return null;
  };

  useEffect(() => {
    resetUpdate({
      title: currentTodo.title,
      details: currentTodo.details,
    });
  }, [currentTodo]);

  return (
    <>
      <div
        className="modal fade show d-block"
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <form
            className="modal-content"
            onSubmit={handleSubmitUpdate(onSubmitUpdate)}
          >
            <div className="modal-header">
              <h5 className="modal-title">Update Todo</h5>
              <button
                type="button"
                className="btn-close"
                onClick={() => {
                  setOpenUpdate(false);
                  setCurrentTodo(null);
                }}
                disabled={updateLoading}
              />
            </div>

            <div className="modal-body">
              <div className="mb-3">
                <label htmlFor="update-title" className="form-label">
                  Title
                </label>
                <input
                  id="update-title"
                  type="text"
                  className={`form-control ${
                    errorsUpdate.title
                      ? "is-invalid"
                      : dirtyUpdate.title
                        ? "is-valid"
                        : ""
                  }`}
                  placeholder="Enter title"
                  disabled={updateLoading}
                  {...registerUpdate("title", {
                    required: "Title is required",
                  })}
                />
                {renderFieldError(errorsUpdate.title, dirtyUpdate.title)}
              </div>

              <div className="mb-3">
                <label htmlFor="update-details" className="form-label">
                  Details
                </label>
                <textarea
                  id="update-details"
                  className={`form-control ${
                    errorsUpdate.details
                      ? "is-invalid"
                      : dirtyUpdate.details
                        ? "is-valid"
                        : ""
                  }`}
                  placeholder="Enter details"
                  rows={3}
                  disabled={updateLoading}
                  {...registerUpdate("details", {
                    required: "Details is required",
                  })}
                />
                {renderFieldError(errorsUpdate.details, dirtyUpdate.details)}
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setOpenUpdate(false);
                  setCurrentTodo(null);
                }}
                disabled={updateLoading}
              >
                Close
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={updateLoading}
              >
                {updateLoading ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                      aria-hidden="true"
                    />
                    Updating...
                  </>
                ) : (
                  "Update Todo"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
      <div
        className="modal-backdrop fade show"
        onClick={() => {
          if (!updateLoading) {
            setOpenUpdate(false);
            setCurrentTodo(null);
          }
        }}
      />
    </>
  );
}

export default UpdateModal;
