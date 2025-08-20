import express from 'express'; //goi Express
import homeController from '../controllers/homeController.js'; //goi controller

let router = express.Router(); //khoi tao Route

let initWebRoutes = (app) => {
  //cach 1:
  router.get('/', (req, res) => {
    return res.send('Nguyễn Phúc Bảo');
  });

  //cach 2: goi ham trong controller
  router.get('/home', homeController.getHomePage); //url cho trang chu
  router.get('/about', homeController.getAboutPage); //url cho trang about
  router.get('/crud', homeController.getCRUD); //url get crud
  router.post('/post-crud', homeController.postCRUD); //url post crud
  router.get('/get-crud', homeController.getFindAllCrud); //url lay findAll
  router.get('/edit-crud', homeController.getEditCRUD); //url get editcrud
  router.put('/put-crud', homeController.putCRUD); //url put crud
  router.get('/delete-crud', homeController.deleteCRUD); //url get delete crud

  return app.use('/', router); //url mac dinh
};

module.exports = initWebRoutes;
