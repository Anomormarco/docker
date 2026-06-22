const app = require("./app");
const { initializeDatabase } = require("./models/userModel");

const port = process.env.PORT || 3002;
const maxDatabaseRetries = Number(process.env.DB_CONNECT_RETRIES || 20);

async function connectWithRetry() {
  for (let attempt = 1; attempt <= maxDatabaseRetries; attempt += 1) {
    try {
      await initializeDatabase();
      return;
    } catch (error) {
      if (attempt === maxDatabaseRetries) {
        throw error;
      }

      console.log(`Waiting for MySQL... attempt ${attempt}/${maxDatabaseRetries}`);
      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
  }
}

connectWithRetry()
  .then(() => {
    app.listen(port, () => {
      console.log(`Database service running on port ${port}`);
    });
  })
  .catch((error) => {
    console.error("MySQL connection failed", error);
    process.exit(1);
  });
