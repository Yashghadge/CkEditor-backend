const db = require('../config/db');

exports.create = async (
  title,
  description
) => {

  const query = `
    INSERT INTO posts
    (title, description)
    VALUES (?, ?)
  `;

  const [result] =
    await db.execute(query, [
      title,
      description
    ]);

  return result;
};

exports.findAll = async () => {

  const [rows] =
    await db.execute(`
      SELECT *
      FROM posts
      ORDER BY id DESC
    `);

  return rows;
};