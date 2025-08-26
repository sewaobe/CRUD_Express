// server.ts

const express = require('express');
const bodyParser = require('body-parser');
const viewEngine = require('./config/viewEngine');
const initWebRoutes = require('./route/web');
const connectDB = require('./config/configdb');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Config middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Config view engine
viewEngine(app);

// Init web routes
initWebRoutes(app);

// Connect DB
connectDB();

// Port từ .env hoặc mặc định 6969
const port = Number(process.env.PORT) || 6969;

// Run server
app.listen(port, () => {
  console.log(`🚀 Backend Nodejs is running on port: ${port}`);
});
