const { all, get, run } = require("../config/db");

async function createTask(title, description, userId, status = "pending") {
  const result = await run(
    `
      INSERT INTO tasks (title, description, status, user_id)
      VALUES (?, ?, ?, ?)
    `,
    [title, description, status, userId]
  );

  return getTaskById(result.id, userId);
}

async function getTasksByUser(userId, page = 1, limit = 10, search = "") {
  const offset = (page - 1) * limit;
  const filters = ["user_id = ?", "is_deleted = 0"];
  const params = [userId];

  if (search) {
    filters.push("LOWER(title) LIKE ?");
    params.push(`%${search.toLowerCase()}%`);
  }

  const whereClause = filters.join(" AND ");
  const tasks = await all(
    `
      SELECT id, title, description, status, user_id, is_deleted, created_at
      FROM tasks
      WHERE ${whereClause}
      ORDER BY created_at DESC, id DESC
      LIMIT ? OFFSET ?
    `,
    [...params, limit, offset]
  );

  const totalRow = await get(
    `
      SELECT COUNT(*) AS total
      FROM tasks
      WHERE ${whereClause}
    `,
    params
  );

  return {
    tasks,
    pagination: {
      page,
      limit,
      total: totalRow ? totalRow.total : 0
    }
  };
}

async function updateTask(taskId, userId, data) {
  const fields = [];
  const params = [];

  if (data.title !== undefined) {
    fields.push("title = ?");
    params.push(data.title);
  }

  if (data.description !== undefined) {
    fields.push("description = ?");
    params.push(data.description);
  }

  if (data.status !== undefined) {
    fields.push("status = ?");
    params.push(data.status);
  }

  if (fields.length === 0) {
    return getTaskById(taskId, userId);
  }

  params.push(taskId, userId);

  await run(
    `
      UPDATE tasks
      SET ${fields.join(", ")}
      WHERE id = ? AND user_id = ? AND is_deleted = 0
    `,
    params
  );

  return getTaskById(taskId, userId);
}

async function softDeleteTask(taskId, userId) {
  await run(
    `
      UPDATE tasks
      SET is_deleted = 1
      WHERE id = ? AND user_id = ? AND is_deleted = 0
    `,
    [taskId, userId]
  );
}

function getTaskById(taskId, userId) {
  return get(
    `
      SELECT id, title, description, status, user_id, is_deleted, created_at
      FROM tasks
      WHERE id = ? AND user_id = ? AND is_deleted = 0
    `,
    [taskId, userId]
  );
}

module.exports = {
  createTask,
  getTasksByUser,
  updateTask,
  softDeleteTask,
  getTaskById
};
