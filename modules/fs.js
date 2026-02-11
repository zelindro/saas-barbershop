const fs = require('fs');
const path = require('path');

// Criar uma pasta
// fs.mkdir(path.join(__dirname, '/test'), (error) => {
//   if (error) {
//     return console.log(error);
//   }
//   console.log('Pasta criada com sucesso!');
// });

// Criar um arquivo
fs.writeFile(
  path.join(__dirname, '/test', 'test.txt'),
  'Hello World!',
  (error) => {
    if (error) {
      return console.log(error);
    }
    console.log('Arquivo criado com sucesso!');

    // Adicionar conteúdo a um arquivo
    fs.appendFile(
      path.join(__dirname, '/test', 'test.txt'),
      'Hello User!',
      (error) => {
        if (error) {
          return console.log(error);
        }
        console.log('Conteúdo adicionado com sucesso!');
      },
    );

    // Ler um arquivo
    fs.readFile(
      path.join(__dirname, '/test', 'test.txt'),
      'utf-8',
      (error, data) => {
        if (error) {
          return console.log(error);
        }
        console.log(data);
      },
    );
  },
);
