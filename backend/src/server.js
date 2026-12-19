require('dotenv').config();
const app = require('./app');
const { connectDB } = require('./config/db');
// Ensure Employee model is registered before sequelize.sync()
require('./models/Employee');

const PORT = Number(process.env.PORT) || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
};

startServer();
