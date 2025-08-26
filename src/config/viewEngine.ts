// viewEngine.ts

import express = require('express'); // CommonJS import cho TypeScript
const configViewEngine = (app: express.Application): void => {
  app.use(express.static('./src/public'));
  app.set('view engine', 'ejs');
  app.set('views', './src/views');
};

// Xuất CommonJS
module.exports = configViewEngine;
