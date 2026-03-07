const request = require('supertest');
const express = require('express');

// Dummy app for simple middleware/route testing
const app = express();
app.get('/api/health', (req, res) => res.status(200).json({ status: 'ok' }));

describe('API Health Check', () => {
  it('should return 200 OK on health route', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toEqual(200);
    expect(res.body.status).toEqual('ok');
  });
});
