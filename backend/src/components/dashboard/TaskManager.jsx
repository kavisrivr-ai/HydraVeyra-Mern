
import { useState, useEffect, useCallback } from "react";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  uploadAttachment,
  summarizeTask
} from "../../services/taskApi";

import { useAuth } from "../../context/AuthContext";

import "./TaskManager.css";

const initialForm = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Pending",
  dueDate: ""
};

export default function TaskManager() {
  const { isAdmin } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(initialForm);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [summarizingId, setSummarizingId] = useState("");

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // FETCH TASKS FROM ATLAS
  const loadTasks = useCallback(async () => {
    try {
      setError("");
      setLoading(true);

      const response = await getTasks();

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      setTasks(response.data.tasks || []);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to load tasks"
      );

    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // FORM INPUT
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // CREATE TASK
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      setError("Task title is required");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const response = await createTask({
        ...form,
        title: form.title.trim(),
        dueDate: form.dueDate || null
      });

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      setForm(initialForm);

      setMessage(
        "Task successfully saved in MongoDB Atlas!"
      );

      await loadTasks();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Task creation failed"
      );

    } finally {
      setSaving(false);
    }
  };

  // UPDATE TASK STATUS
  const handleStatusChange = async (id, status) => {
    try {
      setError("");
      setMessage("");

      const response = await updateTask(id, { status });

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      setMessage("Task status updated successfully");

      await loadTasks();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update task"
      );
    }
  };

  // DELETE TASK
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    try {
      setError("");
      setMessage("");

      const response = await deleteTask(id);

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      setMessage("Task deleted successfully");

      await loadTasks();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete task"
      );
    }
  };

  // UPLOAD ATTACHMENT
  const handleAttachment = async (id, e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must not exceed 5 MB");
      e.target.value = "";
      return;
    }

    try {
      setError("");
      setMessage("");

      const response = await uploadAttachment(id, file);

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      setMessage(
        "Image uploaded to Cloudinary and URL saved in Atlas"
      );

      await loadTasks();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Attachment upload failed"
      );

    } finally {
      e.target.value = "";
    }
  };

  // AI AUTO SUMMARIZER
  const handleSummarize = async (taskId) => {
    try {
      setSummarizingId(taskId);
      setError("");
      setMessage("");

      const response = await summarizeTask(taskId);

      if (!response.data.success) {
        throw new Error(response.data.message);
      }

      setMessage(
        "AI summary generated and saved in MongoDB Atlas!"
      );

      await loadTasks();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "AI summarization failed"
      );

    } finally {
      setSummarizingId("");
    }
  };

  return (
    <div className="task-manager">

      {/* HEADER */}
      <div className="task-manager-header">

        <div>
          <h1>Task Management</h1>

          <p>
            Manage and track your HydraVeyra tasks.
          </p>
        </div>

        <button
          type="button"
          className="task-refresh-btn"
          onClick={loadTasks}
          disabled={loading}
        >
          {loading ? "Loading..." : "Refresh"}
        </button>

      </div>

      {/* ERROR */}
      {error && (
        <div className="task-error">
          {error}
        </div>
      )}

      {/* SUCCESS */}
      {message && (
        <div className="task-success">
          {message}
        </div>
      )}

      {/* CREATE FORM */}
      <div className="task-form-card">

        <h2>Create New Task</h2>

        <form onSubmit={handleSubmit}>

          <div className="task-field">
            <label>Task Title</label>

            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter task title"
              required
            />
          </div>

          <div className="task-field">
            <label>Description</label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Enter task description"
              rows="3"
            />
          </div>

          <div className="task-form-row">

            <div className="task-field">
              <label>Priority</label>

              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div className="task-field">
              <label>Status</label>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

          </div>

          <div className="task-field">
            <label>Due Date</label>

            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="task-submit-btn"
            disabled={saving}
          >
            {saving ? "Saving to Atlas..." : "Create Task"}
          </button>

        </form>
      </div>

      {/* TASK LIST */}
      <div className="task-list-section">

        <h2>
          {isAdmin ? "All Tasks" : "My Tasks"}
          {" "}({tasks.length})
        </h2>

        {loading ? (
          <p>Loading tasks from backend...</p>
        ) : tasks.length === 0 ? (
          <div className="task-empty">
            <h3>No Tasks Found</h3>
            <p>Create your first task above.</p>
          </div>
        ) : (

          <div className="task-grid">

            {tasks.map(task => (

              <div className="task-card" key={task._id}>

                <div className="task-card-heading">

                  <h3>{task.title}</h3>

                  <span
                    className={`task-priority ${task.priority?.toLowerCase()}`}
                  >
                    {task.priority}
                  </span>

                </div>

                <p className="task-description">
                  {task.description || "No description"}
                </p>

                {isAdmin && task.user && (
                  <p className="text-sm text-slate-500">
                    Created by: {task.user.name}
                  </p>
                )}

                {/* AI SUMMARY BUTTON */}
                <button
                  type="button"
                  className="task-submit-btn"
                  onClick={() => handleSummarize(task._id)}
                  disabled={summarizingId === task._id}
                >
                  {summarizingId === task._id
                    ? "Generating AI Summary..."
                    : "✨ AI Auto-Summarize"}
                </button>

                {/* AI SUMMARY */}
                {task.aiSummary && (
                  <div className="mt-3 rounded-lg border border-cyan-200 bg-cyan-50 p-3">

                    <h4 className="font-semibold text-cyan-900">
                      AI Task Summary
                    </h4>

                    <p className="mt-2 whitespace-pre-line text-sm text-slate-700">
                      {task.aiSummary}
                    </p>

                    {task.aiSummaryUpdatedAt && (
                      <p className="mt-2 text-xs text-slate-500">
                        Saved:{" "}
                        {new Date(
                          task.aiSummaryUpdatedAt
                        ).toLocaleString()}
                      </p>
                    )}

                  </div>
                )}

                <p>
                  <strong>Status:</strong> {task.status}
                </p>

                <p>
                  <strong>Due Date:</strong>{" "}
                  {task.dueDate
                    ? new Date(task.dueDate).toLocaleDateString()
                    : "Not set"}
                </p>

                <p>
                  <strong>Created:</strong>{" "}
                  {task.createdAt
                    ? new Date(task.createdAt).toLocaleDateString()
                    : "N/A"}
                </p>

                {/* UPDATE STATUS */}
                <div className="task-field">

                  <label>Update Status</label>

                  <select
                    value={task.status}
                    onChange={(e) =>
                      handleStatusChange(
                        task._id,
                        e.target.value
                      )
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>

                </div>

                {/* EXISTING ATTACHMENT */}
                {task.attachmentUrl && (
                  <div className="task-attachment">

                    <h4>Attachment</h4>

                    <a
                      href={task.attachmentUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img
                        src={task.attachmentUrl}
                        alt="Task attachment"
                      />
                    </a>

                  </div>
                )}

                {/* UPLOAD */}
                <div className="task-field">

                  <label>Upload Image (Max 5 MB)</label>

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) =>
                      handleAttachment(task._id, e)
                    }
                  />

                </div>

                {/* DELETE */}
                <button
                  type="button"
                  className="task-delete-btn"
                  onClick={() => handleDelete(task._id)}
                >
                  Delete Task
                </button>

              </div>

            ))}

          </div>
        )}

      </div>

    </div>
  );
}
