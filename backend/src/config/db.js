require('dotenv').config();
const { Sequelize } = require('sequelize');

/**
 * Sequelize instance configured from environment variables.
 * Uses PostgreSQL dialect with underscored column naming by default.
 */
const sequelize = new Sequelize(
  process.env.PGDATABASE,
  process.env.PGUSER,
  process.env.PGPASSWORD,
  {
    host: process.env.PGHOST || 'localhost',
    port: Number(process.env.PGPORT) || 5432,
    dialect: 'postgres',
    logging: false,
    define: {
      underscored: true,
      timestamps: true,
    },
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  }
);

/**
 * Verifies the PostgreSQL connection and synchronizes Sequelize models.
 * Exits the process on startup failure to avoid running with a broken DB connection.
 */
const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('PostgreSQL connection established successfully.');

    await sequelize.sync();
    console.log('Database tables synchronized successfully.');
  } catch (error) {
    console.error('Unable to connect to or synchronize PostgreSQL database:', error.message);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };
