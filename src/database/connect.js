const mongoose = require('mongoose');
const dns = require('dns');

// Resolve problema do DNV quando tentando se conectar ao mongodb
dns.setServers(['1.1.1.1', '8.8.8.8']);

const connectToDatabase = async () => {
  try {
    await mongoose.connect(
      `mongodb+srv://${process.env.MONGODB_USERNAME}:${
        process.env.MONGODB_PASSWORD
      }@projeto0.m5cm8mf.mongodb.net/?appName=database`,
    );
    return console.log('Conectado ao MongoDB!');
  } catch (error) {
    return console.error('Erro ao conectar ao MongoDB: ', error);
  }
};

module.exports = connectToDatabase;
