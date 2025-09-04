import express from 'express';
import { resolve } from 'node:path';

import routes from './routes.js';

import './database';
class App {
  constructor() {
    this.app = express();

    this.middleware();
    this.routes();
  }

  middleware() {
    this.app.use(express.json());
    this.app.use(
      '/product-file',
      express.static(resolve(__dirname, '..', 'uploads')),
    );
    this.app.use(
      '/category-file',
      express.static(resolve(__dirname, '..', 'uploads')),
    );
  }

  routes() {
    this.app.use(routes); // <- ESSA LINHA É FUNDAMENTAL
  }
}

export default new App().app;
