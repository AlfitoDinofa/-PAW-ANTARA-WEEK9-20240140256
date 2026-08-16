const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define(
  'User',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: { msg: 'Username tidak boleh kosong' },
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      // ini sudah berupa hash bcrypt, bukan plaintext
    },
  },
  {
    tableName: 'users',
    timestamps: true,
  }
);

module.exports = User;
