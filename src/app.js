const express = require("express");

const authRoutes = require("./routes/auth.routes");
const taskRoutes = require("./routes/task.routes");
const { notFoundHandler, errorHandler } = require("./middleware/error.middleware");
const { sendSuccess } = require("./utils/response");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  return res.status(200).send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Task Manager Backend</title>
        <style>
          :root {
            color-scheme: light;
            --bg: #f5efe6;
            --panel: #fffdf8;
            --text: #1f2937;
            --muted: #5b6470;
            --accent: #0f766e;
            --accent-soft: #ccfbf1;
            --border: #d6d3d1;
          }

          * { box-sizing: border-box; }
          body {
            margin: 0;
            font-family: Georgia, "Times New Roman", serif;
            background:
              radial-gradient(circle at top left, #fef3c7 0, transparent 35%),
              radial-gradient(circle at bottom right, #bfdbfe 0, transparent 30%),
              var(--bg);
            color: var(--text);
          }

          .wrap {
            min-height: 100vh;
            display: grid;
            place-items: center;
            padding: 24px;
          }

          .card {
            width: min(900px, 100%);
            background: var(--panel);
            border: 1px solid var(--border);
            border-radius: 24px;
            padding: 32px;
            box-shadow: 0 20px 60px rgba(15, 23, 42, 0.08);
          }

          h1 {
            margin: 0 0 12px;
            font-size: clamp(2rem, 5vw, 3.5rem);
            line-height: 1;
          }

          p {
            color: var(--muted);
            font-size: 1.05rem;
          }

          .pill {
            display: inline-block;
            margin-bottom: 16px;
            padding: 8px 12px;
            border-radius: 999px;
            background: var(--accent-soft);
            color: var(--accent);
            font: 600 0.9rem Arial, sans-serif;
          }

          .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            gap: 16px;
            margin-top: 28px;
          }

          .box {
            border: 1px solid var(--border);
            border-radius: 18px;
            padding: 18px;
            background: #fff;
          }

          .box h2 {
            margin: 0 0 10px;
            font-size: 1.15rem;
          }

          ul {
            margin: 0;
            padding-left: 18px;
            color: var(--muted);
          }

          code, a {
            color: var(--accent);
            word-break: break-word;
          }

          .links {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            margin-top: 24px;
          }

          .links a {
            text-decoration: none;
            border: 1px solid var(--accent);
            border-radius: 999px;
            padding: 10px 14px;
            font: 600 0.95rem Arial, sans-serif;
          }
        </style>
      </head>
      <body>
        <main class="wrap">
          <section class="card">
            <span class="pill">Task Manager Backend API</span>
            <h1>Your backend is running</h1>
            <p>
              This project is an Express + SQLite backend with JWT authentication,
              task CRUD, pagination, search, and soft delete.
            </p>

            <div class="links">
              <a href="/api/health" target="_blank" rel="noreferrer">Open Health Check</a>
              <a href="/api/tasks" target="_blank" rel="noreferrer">Tasks Route</a>
            </div>

            <div class="grid">
              <article class="box">
                <h2>Browser Link</h2>
                <ul>
                  <li>Open <code>http://localhost:5000/</code></li>
                  <li>Health JSON: <code>/api/health</code></li>
                </ul>
              </article>

              <article class="box">
                <h2>Auth Routes</h2>
                <ul>
                  <li><code>POST /api/auth/register</code></li>
                  <li><code>POST /api/auth/login</code></li>
                </ul>
              </article>

              <article class="box">
                <h2>Task Routes</h2>
                <ul>
                  <li><code>POST /api/tasks</code></li>
                  <li><code>GET /api/tasks?page=1&limit=10&search=build</code></li>
                  <li><code>PUT /api/tasks/:id</code></li>
                  <li><code>DELETE /api/tasks/:id</code></li>
                </ul>
              </article>

              <article class="box">
                <h2>Testing Tools</h2>
                <ul>
                  <li>Browser is enough for <code>GET</code> routes</li>
                  <li>Use Postman or Thunder Client for <code>POST</code>, <code>PUT</code>, <code>DELETE</code></li>
                </ul>
              </article>
            </div>
          </section>
        </main>
      </body>
    </html>
  `);
});

app.get("/api/health", (req, res) => {
  return sendSuccess(res, 200, "API is healthy", {
    uptime: process.uptime()
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
