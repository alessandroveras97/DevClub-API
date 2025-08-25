import { v4 } from 'uuid';
import User from '../models/User.js';
import * as Yup from 'yup';

class UserController {
  async store(req, res) {
    try {
      // Validação com Yup
      const schema = Yup.object().shape({
        name: Yup.string()
          .matches(
            /^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/,
            'O nome deve conter apenas letras e espaços',
          )
          .required('O nome é obrigatório'),
        email: Yup.string()
          .email('E-mail inválido')
          .required('O e-mail é obrigatório'),
        password: Yup.string()
          .matches(/^\d+$/, 'A senha deve conter apenas números')
          .min(6, 'A senha deve ter pelo menos 6 caracteres')
          .required('A senha é obrigatória'),
        admin: Yup.boolean(),
      });

      await schema.validate(req.body, { abortEarly: false });

      const { name, email, password, admin } = req.body;

      // Verifica se o email já existe
      const userExists = await User.findOne({ where: { email } });
      if (userExists) {
        return res.status(400).json({
          errors: [{ field: 'email', message: 'Email já cadastrado' }],
        });
      }

      // Cria usuário (hook no model cria o hash)
      const user = await User.create({
        id: v4(),
        name,
        email,
        password,
        admin,
      });

      const { id, name: userName, email: userEmail, admin: userAdmin } = user;

      return res.status(201).json({
        id,
        name: userName,
        email: userEmail,
        admin: userAdmin,
      });
    } catch (error) {
      if (error.name === 'ValidationError') {
        const yupErrors = error.inner.map((err) => ({
          field: err.path,
          message: err.message,
        }));
        return res.status(400).json({ errors: yupErrors });
      }

      console.error('Erro ao criar usuário:', error);
      return res.status(500).json({ error: 'Erro no servidor' });
    }
  }
}

export default new UserController();
