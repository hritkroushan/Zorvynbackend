const jwt = require("jsonwebtoken");

const { get } = require("../config/db");
const { createError } = require("../utils/response");

async function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw createError(401, "Authorization token is required");
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await get(
      "SELECT id, name, email, created_at FROM users WHERE id = ?",
      [decoded.id]
    );

    if (!user) {
      throw createError(401, "Invalid authentication token");
    }

    req.user = user;
    return next();
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return next(createError(401, "Invalid or expired token"));
    }

    return next(error);
  }
}

module.exports = authMiddleware;
