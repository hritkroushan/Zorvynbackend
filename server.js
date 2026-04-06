require("dotenv").config();

const app = require("./src/app");
const { connectDb } = require("./src/config/db");
const { initializeDatabase } = require("./src/models/init.model");

const PORT = process.env.PORT || 5000;

async function bootstrap() {
  try {
    await connectDb();
    await initializeDatabase();

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

bootstrap();
