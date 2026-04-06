const authService = require("../services/auth.service");
const { sendSuccess } = require("../utils/response");

async function register(req, res, next) {
  try {
    const data = await authService.registerUser(req.body);
    return sendSuccess(res, 201, "User registered successfully", data);
  } catch (error) {
    return next(error);
  }
}

async function login(req, res, next) {
  try {
    const data = await authService.loginUser(req.body);
    return sendSuccess(res, 200, "User logged in successfully", data);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  register,
  login
};
