import type React from "react";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

import { createTodo } from "../api/todo";
import type { CreateTodoInterface } from "../types/todo";

function CreateModal({
  getTodos,
  setOpenCreate,
  setError,
}: {
  getTodos: () => Promise<void>;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
  setOpenCreate: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const [createLoading, setCreateLoading] = useState(false);

  const {
    register: registerCreate,
    handleSubmit: handleSubmitCreate,
    reset: resetCreate,
    formState: { errors: errorsCreate, dirtyFields: dirtyCreate },
  } = useForm<CreateTodoInterface>();

  const onSubmitCreate: SubmitHandler<CreateTodoInterface> = async (data) => {
    setCreateLoading(true);
    setError(null);

    try {
      await createTodo(data);
      resetCreate();
      setOpenCreate(false);
      await getTodos();
    } catch {
      setError("Error creating todo");
      console.error("Error creating todo");
    } finally {
      setCreateLoading(false);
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
            onSubmit={handleSubmitCreate(onSubmitCreate)}
          >
            <div className="modal-header">
              <h5 className="modal-title">Create Todo</h5>
              <button
                type="button"
                className="btn-close"
                onClick={() => setOpenCreate(false)}
                disabled={createLoading}
              />
            </div>

            <div className="modal-body">
              <div className="mb-3">
                <label htmlFor="create-title" className="form-label">
                  Title
                </label>
                <input
                  id="create-title"
                  type="text"
                  className={`form-control ${
                    errorsCreate.title
                      ? "is-invalid"
                      : dirtyCreate.title
                        ? "is-valid"
                        : ""
                  }`}
                  placeholder="Enter title"
                  disabled={createLoading}
                  {...registerCreate("title", {
                    required: "Title is required",
                  })}
                />
                {renderFieldError(errorsCreate.title, dirtyCreate.title)}
              </div>

              <div className="mb-3">
                <label htmlFor="create-details" className="form-label">
                  Details
                </label>
                <textarea
                  id="create-details"
                  className={`form-control ${
                    errorsCreate.details
                      ? "is-invalid"
                      : dirtyCreate.details
                        ? "is-valid"
                        : ""
                  }`}
                  placeholder="Enter details"
                  rows={3}
                  disabled={createLoading}
                  {...registerCreate("details", {
                    required: "Details is required",
                  })}
                />
                {renderFieldError(errorsCreate.details, dirtyCreate.details)}
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setOpenCreate(false)}
                disabled={createLoading}
              >
                Close
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={createLoading}
              >
                {createLoading ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                      aria-hidden="true"
                    />
                    Creating...
                  </>
                ) : (
                  "Create Todo"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
      <div
        className="modal-backdrop fade show"
        onClick={() => !createLoading && setOpenCreate(false)}
      />
    </>
  );
}

export default CreateModal;
