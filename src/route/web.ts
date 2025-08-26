// web.ts

import express = require('express'); // TypeScript CommonJS import
const homeController = require('../controllers/homeController');

const router = express.Router();

const initWebRoutes = (app: express.Application): express.Application => {
  // Route inline
  router.get('/', (req: express.Request, res: express.Response) => {
    return res.send('Nguyễn Phúc Bảo');
  });

  // Gọi hàm trong controller
  router.get('/home', homeController.getHomePage); // url cho trang chủ
  router.get('/about', homeController.getAboutPage); // url cho trang about
  router.get('/crud', homeController.getCRUD); // url get crud
  router.post('/post-crud', homeController.postCRUD); // url post crud
  router.get('/get-crud', homeController.getFindAllCrud); // url lấy findAll
  router.get('/edit-crud', homeController.getEditCRUD); // url get editcrud
  router.put('/put-crud', homeController.putCRUD); // url put crud
  router.get('/delete-crud', homeController.deleteCRUD); // url get delete crud

  app.use('/', router); // url mặc định
  return app;
};

// Xuất CommonJS
module.exports = initWebRoutes;
