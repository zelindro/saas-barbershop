// Criar um servidor utilizando o framework Express do Node.js

const express = require('express');
const UserModel = require('../src/database/models/user.model');

const app = express();

// Rota home
app.get('/', (request, response) => {
  response.contentType('application/html');
  response.status(200).send('<h1>Home Page</h1>');
});

// Rota users
app.get('/users', (request, response) => {
  const users = [
    { name: 'Alice', email: 'alice@example.com' },
    { name: 'Bob', email: 'bob@example.com' },
    { name: 'Charlie', email: 'charlie@example.com' },
  ];

  response.status(200).json(users);
});

app.post('/users', (request, response) => {
  const user = UserModel.create(request.body);
  response.status(201).json(user);
});

const port = 8080;

app.listen(port, () => {
  console.log(`Servidor rodando na porta: http://localhost:${port}`);
});
