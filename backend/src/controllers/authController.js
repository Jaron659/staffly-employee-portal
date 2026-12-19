const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Sequelize } = require('sequelize');
const Employee = require('../models/Employee');

const SALT_ROUNDS = 12;

/**
 * Formats an Employee instance into a safe public object without password.
 * @param {import('sequelize').Model} employee
 */
const formatEmployeeResponse = (employee) => ({
  id: employee.id,
  firstName: employee.firstName,
  lastName: employee.lastName,
  age: employee.age,
  gender: employee.gender,
  phoneNumber: employee.phoneNumber,
  email: employee.email,
});

/**
 * POST /api/auth/register
 * Registers a new employee after checking case-insensitive email uniqueness.
 */
const register = async (req, res, next) => {
  try {
    const { firstName, lastName, age, gender, phoneNumber, email, password } = req.body;
    const normalizedEmail = email.trim().toLowerCase();

    const existingEmployee = await Employee.findOne({
      where: Sequelize.where(Sequelize.fn('LOWER', Sequelize.col('email')), normalizedEmail),
    });

    if (existingEmployee) {
      return res.status(409).json({
        success: false,
        message: 'Email already registered',
        errors: [{ field: 'email', message: 'Email already registered' }],
      });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    await Employee.create({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      age: Number(age),
      gender,
      phoneNumber: phoneNumber.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    });

    return res.status(201).json({
      success: true,
      message: 'Employee registered successfully. Please log in.',
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * POST /api/auth/login
 * Authenticates an employee using email and password, returning a JWT (id payload only).
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = email.trim().toLowerCase();

    const employee = await Employee.scope('withPassword').findOne({
      where: Sequelize.where(Sequelize.fn('LOWER', Sequelize.col('email')), normalizedEmail),
    });

    if (!employee) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    const isPasswordValid = await employee.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    const token = jwt.sign({ id: employee.id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '1d',
    });

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        employee: formatEmployeeResponse(employee),
      },
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * POST /api/auth/logout
 * Stateless JWT logout acknowledgement; client clears stored credentials.
 */
const logout = (_req, res) => {
  return res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
};

module.exports = {
  register,
  login,
  logout,
};
