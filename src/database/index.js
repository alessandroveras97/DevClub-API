import Sequelize from 'sequelize';

import configDatabase from '../config/database.js';

import User from '../app/models/User.js';
import Product from '../app/models/Product.js';

const models = [User, Product];
console.log(models);

class Database {
  constructor() {
    this.init();
  }

  init() {
    this.connection = new Sequelize(configDatabase);

    models.forEach((model) => model.init(this.connection));
  }
}

export default new Database();
