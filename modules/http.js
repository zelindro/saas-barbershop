// Criar um servidor HTTP simples usando o módulo 'http' do Node.js

const http = require('http');

const port = 8080;

const server = http.createServer((request, response) => {
  // Rota home
  if (request.url === '/') {
    response.writeHead(200, { 'Content-Type': 'text/html' });
    response.end('<h1>Home Page</h1>');
  }

  // Rota users
  if (request.url === '/users') {
    const users = [
      { name: 'Alice', email: 'alice@gmail.com' },
      { name: 'Bob', email: 'bob@gmail.com' },
      { name: 'Charlie', email: 'charlie@gmail.com' },
    ];

    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify(users));
  }
});

server.listen(port, () =>
  console.log(`Rodando na porta: http://localhost:${port}`),
);
