const dotenv = require('dotenv');
const connectToDatabase = require('./src/database/connect');

// require('./modules/path');
// require('./modules/fs');
// require('./modules/https');

require('./modules/express');

dotenv.config();

connectToDatabase();
