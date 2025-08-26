// userService.ts

const bcrypt = require('bcryptjs');
const db = require('../models/index'); // bỏ .js khi dùng CommonJS
import type { User as UserType } from '../models/user';
const { User } = require('../models/user');

// Interface vẫn dùng TypeScript nếu muốn typing
interface CreateUserDto {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  address: string;
  phoneNumber: string;
  gender: string; // từ form thường là '1' hoặc '0'
  roleId: string;
}

const salt = bcrypt.genSaltSync(10);

// Hàm hash mật khẩu
const hashUserPassword = async (password: string): Promise<string> => {
  const hashPassword = await bcrypt.hash(password, salt);
  return hashPassword;
};

// Tạo user mới
const createNewUser = async (data: CreateUserDto): Promise<string> => {
  try {
    const hashPasswordFromBcrypt = await hashUserPassword(data.password);
    await db.User.create({
      email: data.email,
      password: hashPasswordFromBcrypt,
      firstName: data.firstName,
      lastName: data.lastName,
      address: data.address,
      phoneNumber: data.phoneNumber,
      gender: data.gender === '1' ? true : false,
      roleId: data.roleId,
    });
    return 'OK create a new user successful';
  } catch (e) {
    throw e;
  }
};

// Lấy tất cả user
const getAllUser = async (): Promise<UserType[]> => {
  try {
    const users = await db.User.findAll({
      raw: true,
    });
    return users;
  } catch (e) {
    throw e;
  }
};

// Lấy user theo id
const getUserInfoById = async (
  userId: number | string,
): Promise<UserType | null> => {
  try {
    const user = await db.User.findOne({
      where: { id: userId },
      raw: true,
    });
    return user;
  } catch (e) {
    throw e;
  }
};

// Cập nhật user
const updateUser = async (
  data: Partial<UserType>,
): Promise<UserType[] | undefined> => {
  try {
    const user = await db.User.findOne({
      where: { id: data.id },
    });

    if (user) {
      user.firstName = data.firstName ?? user.firstName;
      user.lastName = data.lastName ?? user.lastName;
      user.address = data.address ?? user.address;

      await user.save();

      const allUsers = await db.User.findAll();
      return allUsers;
    }
    return;
  } catch (e) {
    throw e;
  }
};

// Xóa user theo id
const deleteUserById = async (userId: number | string): Promise<void> => {
  try {
    const user = await db.User.findOne({
      where: { id: userId },
    });
    if (user) {
      await user.destroy();
    }
  } catch (e) {
    throw e;
  }
};

// Xuất ra CommonJS
module.exports = {
  createNewUser,
  getAllUser,
  getUserInfoById,
  updateUser,
  deleteUserById,
};
