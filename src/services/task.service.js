const {
  createTask: createTaskRecord,
  getTaskById,
  getTasksByUser,
  softDeleteTask,
  updateTask: updateTaskRecord
} = require("../models/task.model");
const { createError } = require("../utils/response");

const allowedStatuses = ["pending", "in-progress", "completed"];

function parsePositiveInteger(value, fallback) {
  const parsed = Number.parseInt(value, 10);
  if (Number.isNaN(parsed) || parsed <= 0) {
    return fallback;
  }

  return parsed;
}

function validateTaskPayload(payload, isUpdate = false) {
  const { title, description, status } = payload;

  if (!isUpdate || title !== undefined) {
    if (!title || typeof title !== "string" || title.trim().length < 3) {
      throw createError(400, "Title must be at least 3 characters long");
    }
  }

  if (description !== undefined && typeof description !== "string") {
    throw createError(400, "Description must be a string");
  }

  if (!isUpdate || status !== undefined) {
    if (!allowedStatuses.includes(status)) {
      throw createError(400, "Status must be one of pending, in-progress, or completed");
    }
  }
}

async function getTaskByIdForUser(userId, taskId) {
  const task = await getTaskById(taskId, userId);

  if (!task) {
    throw createError(404, "Task not found");
  }

  return task;
}

async function createTask(userId, payload) {
  validateTaskPayload(payload);
  return createTaskRecord(
    payload.title.trim(),
    payload.description ? payload.description.trim() : "",
    userId,
    payload.status
  );
}

async function getTasks(userId, query) {
  const page = parsePositiveInteger(query.page, 1);
  const limit = Math.min(parsePositiveInteger(query.limit, 10), 100);
  const search = typeof query.search === "string" ? query.search.trim() : "";

  const result = await getTasksByUser(userId, page, limit, search);
  const total = result.pagination.total;

  return {
    tasks: result.tasks,
    pagination: {
      page,
      limit,
      total,
      totalPages: total === 0 ? 0 : Math.ceil(total / limit)
    },
    filters: {
      search
    }
  };
}

async function updateTask(userId, taskId, payload) {
  await getTaskByIdForUser(userId, taskId);
  validateTaskPayload(payload, true);

  if (
    payload.title === undefined &&
    payload.description === undefined &&
    payload.status === undefined
  ) {
    throw createError(400, "At least one field is required to update the task");
  }

  return updateTaskRecord(taskId, userId, {
    title: payload.title !== undefined ? payload.title.trim() : undefined,
    description: payload.description !== undefined ? payload.description.trim() : undefined,
    status: payload.status
  });
}

async function deleteTask(userId, taskId) {
  await getTaskByIdForUser(userId, taskId);
  await softDeleteTask(taskId, userId);

  return { id: Number(taskId) };
}

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask
};
