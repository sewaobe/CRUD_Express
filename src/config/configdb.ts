// configdb.ts

import { Sequelize } from 'sequelize'; // giữ typing cho TS

const sequelize = new Sequelize('crud_express', 'root', '123456789', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false,
});

const connectDB = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    console.log('✅ Connection has been established successfully.');
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error);
  }
};

// Xuất CommonJS
module.exports = connectDB;
