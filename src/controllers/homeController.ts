// homeController.ts

import { Request, Response } from 'express'; // Giữ type cho TS
const db = require('../models/index');
const CRUDService = require('../services/CRUDService');

const getHomePage = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await db.User.findAll();
    console.log('..........................');
    console.log(data);
    console.log('..........................');

    res.render('homepage.ejs', {
      data: data,
    });
  } catch (e) {
    console.log(e);
  }
};

const getAboutPage = (req: Request, res: Response): void => {
  res.render('test/about.ejs');
};

const getCRUD = (req: Request, res: Response): void => {
  res.render('crud.ejs');
};

const getAllCrud = async (req: Request, res: Response): Promise<void> => {
  const data = await CRUDService.getAllUser();
  res.render('users/findAllUser.ejs', {
    datalist: data,
  });
};

const postCRUD = async (req: Request, res: Response): Promise<void> => {
  const message = await CRUDService.createNewUser(req.body);
  console.log(message);
  res.send('Post crud to server');
};

const getEditCRUD = async (req: Request, res: Response): Promise<void> => {
  const userId = req.query.id as string;
  if (userId) {
    const userData = await CRUDService.getUserInfoById(userId);
    res.render('users/editUser.ejs', {
      data: userData,
    });
  } else {
    res.send('Không lấy được id');
  }
};

const putCRUD = async (req: Request, res: Response): Promise<void> => {
  const data = req.body;
  const updatedData = await CRUDService.updateUser(data);
  res.render('users/findAllUser.ejs', {
    datalist: updatedData,
  });
};

const deleteCRUD = async (req: Request, res: Response): Promise<void> => {
  const id = req.query.id as string;
  if (id) {
    await CRUDService.deleteUserById(id);
    res.send('Deleted!!!!!!!!!!!!!');
  } else {
    res.send('Not find user');
  }
};

// Xuất CommonJS
module.exports = {
  getHomePage,
  getAboutPage,
  getCRUD,
  postCRUD,
  getFindAllCrud: getAllCrud,
  getEditCRUD,
  putCRUD,
  deleteCRUD,
};
