import { v4 } from 'uuid';
import User from '../models/User.js';

class UserController {
  async store(req, res) {
    try {
      console.log('Chegou no endpoint POST /users');
      console.log('Body recebido:', req.body);

      const { name, email, password_hash, admin } = req.body;

      const user = await User.create({
        id: v4(),
        name,
        email,
        password_hash,
        admin,
      });

      // Agora pegando também o admin
      const { id, name: userName, email: userEmail, admin: userAdmin } = user;

      return res.status(201).json({
        id,
        name: userName,
        email: userEmail,
        admin: userAdmin,
      });
    } catch (error) {
      console.error('Erro ao criar usuário:', error);
      return res.status(500).json({ error: error.message });
    }
  }
}

export default new UserController();
