const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const { createUser, findUserByEmail } = require("../models/user.model");
const { createError, sanitizeUser } = require("../utils/response");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateRegistrationInput(payload) {
  const { name, email, password } = payload;

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    throw createError(400, "Name must be at least 2 characters long");
  }

  if (!email || typeof email !== "string" || !emailRegex.test(email.trim().toLowerCase())) {
    throw createError(400, "Please provide a valid email address");
  }

  if (!password || typeof password !== "string" || password.length < 6) {
    throw createError(400, "Password must be at least 6 characters long");
  }
}

function validateLoginInput(payload) {
  const { email, password } = payload;

  if (!email || typeof email !== "string" || !emailRegex.test(email.trim().toLowerCase())) {
    throw createError(400, "Please provide a valid email address");
  }

  if (!password || typeof password !== "string" || password.length < 6) {
    throw createError(400, "Password must be at least 6 characters long");
  }
}

function generateToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
  );
}

async function registerUser(payload) {
  validateRegistrationInput(payload);

  const name = payload.name.trim();
  const email = payload.email.trim().toLowerCase();
  const password = payload.password;

  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    throw createError(409, "Email is already registered");
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const createdUser = await createUser(name, email, hashedPassword);

  return {
    user: sanitizeUser(createdUser),
    token: generateToken(createdUser)
  };
}

async function loginUser(payload) {
  validateLoginInput(payload);

  const email = payload.email.trim().toLowerCase();
  const password = payload.password;

  const user = await findUserByEmail(email);
  if (!user) {
    throw createError(401, "Invalid email or password");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw createError(401, "Invalid email or password");
  }

  return {
    user: sanitizeUser(user),
    token: generateToken(user)
  };
}

module.exports = {
  registerUser,
  loginUser
};
