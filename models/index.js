const sequelize = require('../config/database');
const User = require('./user.model');
const Todo = require('./todo.model');

// Relasi: satu user punya banyak todo
User.hasMany(Todo, { foreignKey: 'user_id', as: 'todos', onDelete: 'CASCADE' });
Todo.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

module.exports = {
  sequelize,
  User,
  Todo,
};
