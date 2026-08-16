const { Todo } = require('../models');
const { success, error } = require('../utils/response');

/**
 * GET /api/todos
 * List semua todo milik user yang sedang login
 */
async function getTodos(req, res) {
  try {
    const todos = await Todo.findAll({
      where: { user_id: req.session.userId },
      order: [['createdAt', 'DESC']],
    });

    return success(res, { message: 'Berhasil mengambil daftar todo', data: todos });
  } catch (err) {
    return error(res, { message: err.message });
  }
}

/**
 * POST /api/todos
 * body: { title }
 */
async function createTodo(req, res) {
  try {
    const { title } = req.body;

    if (!title) {
      return error(res, { code: 400, message: 'Title wajib diisi' });
    }

    const todo = await Todo.create({
      title,
      user_id: req.session.userId,
    });

    return success(res, { code: 201, message: 'Todo berhasil ditambahkan', data: todo });
  } catch (err) {
    return error(res, { message: err.message });
  }
}

/**
 * PUT /api/todos/:id
 * body: { title?, is_done? }
 */
async function updateTodo(req, res) {
  try {
    const { id } = req.params;
    const { title, is_done } = req.body;

    const todo = await Todo.findOne({
      where: { id, user_id: req.session.userId },
    });

    if (!todo) {
      return error(res, { code: 404, message: 'Todo tidak ditemukan' });
    }

    if (title !== undefined) todo.title = title;
    if (is_done !== undefined) todo.is_done = is_done;

    await todo.save();

    return success(res, { message: 'Todo berhasil diupdate', data: todo });
  } catch (err) {
    return error(res, { message: err.message });
  }
}

/**
 * DELETE /api/todos/:id
 */
async function deleteTodo(req, res) {
  try {
    const { id } = req.params;

    const todo = await Todo.findOne({
      where: { id, user_id: req.session.userId },
    });

    if (!todo) {
      return error(res, { code: 404, message: 'Todo tidak ditemukan' });
    }

    await todo.destroy();

    return success(res, { message: 'Todo berhasil dihapus', data: { id: Number(id) } });
  } catch (err) {
    return error(res, { message: err.message });
  }
}

module.exports = { getTodos, createTodo, updateTodo, deleteTodo };
