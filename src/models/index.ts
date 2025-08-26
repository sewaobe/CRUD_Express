const fs = require('fs');
const path = require('path');
const process = require('process');
import { Sequelize, DataTypes, Model } from 'sequelize';
import type { Sequelize as SequelizeType } from 'sequelize';

const configJson = require('../config/config.json');

const basename = path.basename(__filename);
const env = process.env.NODE_ENV || 'development';

interface DbConfig {
  username: string;
  password: string | null;
  database: string;
  host: string;
  dialect: string;
  logging?: boolean;
  use_env_variable?: string;
}

interface Config {
  development: DbConfig;
  test: DbConfig;
  production: DbConfig;
}

const config = (configJson as Config)[env as keyof Config];

interface Db {
  [key: string]: any;
  sequelize?: SequelizeType; // dùng type
  Sequelize?: typeof Sequelize; // class
}

const db: Db = {};

let sequelize: Sequelize;

if (config.use_env_variable) {
  sequelize = new Sequelize(process.env[config.use_env_variable] as string, {
    dialect: config.dialect as any,
    logging: config.logging,
  });
} else {
  const options = {
    host: config.host,
    dialect: config.dialect as any,
    logging: config.logging,
  };

  sequelize = new Sequelize(
    config.database,
    config.username,
    config.password ?? undefined,
    options,
  );
}

fs.readdirSync(__dirname)
  .filter((file: string) => {
    return (
      file.indexOf('.') !== 0 &&
      file !== basename &&
      (file.endsWith('.ts') || file.endsWith('.js')) &&
      !file.includes('.test.')
    );
  })
  .forEach((file: string) => {
    const modelModule = require(path.join(__dirname, file));
    const model =
      modelModule.default?.(sequelize, DataTypes) ??
      modelModule(sequelize, DataTypes);
    db[model.name] = model;
  });

Object.keys(db).forEach((modelName) => {
  const model = db[modelName];
  if (typeof model.associate === 'function') {
    model.associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
