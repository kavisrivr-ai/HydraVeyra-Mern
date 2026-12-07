
import api from "./api";

export const getTasks = () => {
  return api.get("/tasks");
};

export const createTask = (taskData) => {
  return api.post("/tasks", taskData);
};

export const updateTask = (id, taskData) => {
  return api.put(`/tasks/${id}`, taskData);
};

export const deleteTask = (id) => {
  return api.delete(`/tasks/${id}`);
};

export const uploadAttachment = (id, file) => {
  const formData = new FormData();

  formData.append("attachment", file);

  return api.post(
    `/tasks/${id}/attachment`,
    formData
  );
};

export const summarizeTask = (taskId) => {
  return api.post("/ai/summarize-task", {
    taskId
  });
};
