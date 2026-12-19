const { DataTypes } = require('sequelize');
const bcrypt = require('bcrypt');
const { sequelize } = require('../config/db');

/**
 * Employee Sequelize model mapped to the `employees` table.
 * Password is excluded by default via `defaultScope` and stripped in `toJSON`.
 */
const Employee = sequelize.define(
  'Employee',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    firstName: {
      type: DataTypes.STRING(50),
      allowNull: false,
      field: 'first_name',
      set(value) {
        this.setDataValue('firstName', typeof value === 'string' ? value.trim() : value);
      },
      validate: {
        notEmpty: true,
        len: [2, 50],
      },
    },
    lastName: {
      type: DataTypes.STRING(50),
      allowNull: false,
      field: 'last_name',
      set(value) {
        this.setDataValue('lastName', typeof value === 'string' ? value.trim() : value);
      },
      validate: {
        notEmpty: true,
        len: [1, 50],
      },
    },
    age: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: true,
        min: 18,
        max: 65,
      },
    },
    gender: {
      type: DataTypes.ENUM('Male', 'Female', 'Other'),
      allowNull: false,
      validate: {
        isIn: [['Male', 'Female', 'Other']],
      },
    },
    phoneNumber: {
      type: DataTypes.STRING(15),
      allowNull: false,
      field: 'phone_number',
      set(value) {
        this.setDataValue('phoneNumber', typeof value === 'string' ? value.trim() : value);
      },
      validate: {
        notEmpty: true,
      },
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
      set(value) {
        this.setDataValue('email', typeof value === 'string' ? value.trim().toLowerCase() : value);
      },
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
  },
  {
    tableName: 'employees',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    underscored: true,
    defaultScope: {
      attributes: { exclude: ['password'] },
    },
    scopes: {
      withPassword: {
        attributes: { include: ['password'] },
      },
    },
  }
);

/**
 * Compares a plaintext password against the stored bcrypt hash.
 * @param {string} candidatePassword
 * @returns {Promise<boolean>}
 */
Employee.prototype.comparePassword = async function comparePassword(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

/**
 * Ensures the password hash is never serialized in JSON output, even when loaded via `withPassword`.
 */
Employee.prototype.toJSON = function toJSON() {
  const values = { ...this.get() };
  delete values.password;
  return values;
};

module.exports = Employee;
