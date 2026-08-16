require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize, User, Todo } = require('../models');

async function seed() {
  try {
    await sequelize.sync();

    const hashedPassword = await bcrypt.hash('password123', 10);

    const usersData = ['rizki', 'budi'];
    const users = {};

    for (const username of usersData) {
      const [user] = await User.findOrCreate({
        where: { username },
        defaults: { password: hashedPassword },
      });
      users[username] = user;
    }

    const todosData = [
      { title: 'Belajar Sequelize', user: 'rizki' },
      { title: 'Kerjain tugas PAW week 9', user: 'rizki' },
      { title: 'Review pull request', user: 'rizki' },
      { title: 'Setup PostgreSQL lokal', user: 'budi' },
      { title: 'Baca dokumentasi Express session', user: 'budi' },
    ];

    for (const item of todosData) {
      const existing = await Todo.findOne({
        where: { title: item.title, user_id: users[item.user].id },
      });
      if (!existing) {
        await Todo.create({
          title: item.title,
          user_id: users[item.user].id,
        });
      }
    }

    console.log('Seeding selesai: user rizki & budi (password: password123) + todo dummy sudah dibuat.');
    process.exit(0);
  } catch (err) {
    console.error('Seeding gagal:', err.message);
    process.exit(1);
  }
}

seed();
