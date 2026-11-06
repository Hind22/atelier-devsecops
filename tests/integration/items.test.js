const request = require('supertest');
const db = require('../../src/db');
const app = require('../../src/app');

describe('POST /api/items', () => {
  beforeAll(async () => {
    await db.query(`
      CREATE TABLE IF NOT EXISTS test_items (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL
      )
    `);
  });

  afterAll(async () => {
    await db.end();
  });

  test('crée un article valide et confirme son enregistrement dans PostgreSQL', async () => {
    const name = `Article-${Date.now()}-${Math.random()}`;

    const response = await request(app)
      .post('/api/items')
      .send({ name });

    expect(response.status).toBe(201);
    expect(response.body).toEqual({ id: expect.any(Number), name });

    const result = await db.query(
      'SELECT id, name FROM test_items WHERE id = $1',
      [response.body.id]
    );
    expect(result.rows).toEqual([{ id: response.body.id, name }]);
  });

  test('renvoie 400 pour un nom invalide sans ajouter d’enregistrement', async () => {
    const before = await db.query('SELECT COUNT(*)::int AS count FROM test_items');

    const response = await request(app)
      .post('/api/items')
      .send({ name: '   ' });

    const after = await db.query('SELECT COUNT(*)::int AS count FROM test_items');

    expect(response.status).toBe(400);
    expect(after.rows[0].count).toBe(before.rows[0].count);
  });
});
