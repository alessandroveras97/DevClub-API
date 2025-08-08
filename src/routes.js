import { response, Router } from 'express';
import { v4 } from 'uuid';

import User from './app/models/User';

const routes = new Router();

routes.get('/', async (request, response) => {
  try {
    const user = await User.create({
      id: v4(),
      name: 'Alessandro',
      email: 'alessandro@gmail.com',
      password_hash: '123456',
    });

    return response.status(201).json(user);
  } catch (error) {
    console.error('Erro ao criar usuário:', error);
    return response.status(500).json({ error: error.message });
  }
});

export default routes;
