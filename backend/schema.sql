-- Equivalent PostgreSQL DDL for the `employees` table
-- Note: In runtime, Sequelize (`sequelize.sync()`) manages table creation automatically.

CREATE TYPE enum_employees_gender AS ENUM ('Male', 'Female', 'Other');

CREATE TABLE IF NOT EXISTS employees (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  age INTEGER NOT NULL CHECK (age >= 18 AND age <= 65),
  gender enum_employees_gender NOT NULL,
  phone_number VARCHAR(15) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS employees_email_lower_idx ON employees (LOWER(email));
