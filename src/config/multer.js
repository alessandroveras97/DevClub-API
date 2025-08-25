import multer from 'multer';
import { v4 } from 'uuid';

import { extname, resolve } from 'path';
import { UUIDV4 } from 'sequelize';

export default {
  storage: multer.diskStorage({
    destination: resolve(__dirname, '..', '..', 'uploads'),
    filename: (req, file, cb) => {
      cb(null, `${v4()}${extname(file.originalname)}`);
    },
  }),
};
