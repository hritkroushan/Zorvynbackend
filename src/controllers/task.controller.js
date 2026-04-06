const taskService = require("../services/task.service");
const { sendSuccess } = require("../utils/response");

async function createTask(req, res, next) {
  try {
    const data = await taskService.createTask(req.user.id, req.body);
    return sendSuccess(res, 201, "Task created successfully", data);
  } catch (error) {
    return next(error);
  }
}

async function getTasks(req, res, next) {
  try {
    const data = await taskService.getTasks(req.user.id, req.query);
    return sendSuccess(res, 200, "Tasks fetched successfully", data);
  } catch (error) {
    return next(error);
  }
}

async function updateTask(req, res, next) {
  try {
    const data = await taskService.updateTask(req.user.id, req.params.id, req.body);
    return sendSuccess(res, 200, "Task updated successfully", data);
  } catch (error) {
    return next(error);
  }
}

async function deleteTask(req, res, next) {
  try {
    const data = await taskService.deleteTask(req.user.id, req.params.id);
    return sendSuccess(res, 200, "Task deleted successfully", data);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask
};
