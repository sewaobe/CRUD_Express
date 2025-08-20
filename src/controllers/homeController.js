import db from '../models/index'; //import database
import CRUDService from '../services/CRUDService'; //import service

let getHomePage = async (req, res) => {
  try {
    let data = await db.User.findAll(); //lay du lieu tu models/index
    console.log('..........................');
    console.log(data);
    console.log('..........................');
    return res.render('homepage.ejs', {
      data: data, //tra du lieu data ve view
    });
  } catch (e) {
    console.log(e);
  }
};

//ham getAbout
let getAboutPage = (req, res) => {
  return res.render('test/about.ejs');
};

//ham getCRUD
let getCRUD = (req, res) => {
  return res.render('crud.ejs');
};

//ham findAll CRUD
let getAllCrud = async (req, res) => {
  let data = await CRUDService.getAllUser();
  return res.render('users/findAllUser.ejs', {
    datalist: data,
  }); //goi view va truyen du lieu ra view
};

//ham post CRUD
let postCRUD = async (req, res) => {
  //dung async de xu ly bat dong bo
  let message = await CRUDService.createNewUser(req.body);
  console.log(message);
  return res.send('Post crud to server');
};

//ham lay du lieu de edit
let getEditCRUD = async (req, res) => {
  let userId = req.query.id;
  if (userId) {
    //check id
    let userData = await CRUDService.getUserInfoById(userId);

    return res.render('users/editUser.ejs', {
      data: userData,
    });
  } else {
    return res.send('khong lay duoc id');
  }
};

let putCRUD = async (req, res) => {
  let data = req.body;
  let data1 = await CRUDService.updateUser(data); //update roi hien thi lai danh sach user
  return res.render('users/findAllUser.ejs', {
    datalist: data1,
  });
};

let deleteCRUD = async (req, res) => {
  let id = req.query.id; //vi tren view ?id=1
  if (id) {
    await CRUDService.deleteUserById(id);
    return res.send('Deleted!!!!!!!!!!!!!');
  } else {
    return res.send('Not find user');
  }
};

// export ra object
module.exports = {
  getHomePage: getHomePage,
  getAboutPage: getAboutPage,
  getCRUD: getCRUD,
  postCRUD: postCRUD,
  getFindAllCrud: getAllCrud,
  getEditCRUD: getEditCRUD,
  putCRUD: putCRUD,
  deleteCRUD: deleteCRUD,
};
