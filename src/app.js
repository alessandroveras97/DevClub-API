import express from 'express';
import routes from './routes';

import './database';
class App {
  constructor() {
    this.app = express();

    this.middleware();
    this.routes();
  }

  middleware() {
    this.app.use(express.json());
  }

  routes() {
    this.app.use(routes); // <- ESSA LINHA É FUNDAMENTAL
  }
}

export default new App().app;
