import { v4 } from 'uuid';
import User from '../models/User.js';
import * as Yup from 'yup';

class UserController {
  async store(req, res) {
    try {
      // Define o esquema de validação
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
        admin: Yup.boolean(), // opcional
      });

      // Valida o corpo da requisição
      await schema.validate(req.body, { abortEarly: false });

      const { name, email, password, admin } = req.body;
      // Verifica se o email já existe
      const userExists = await User.findOne({ where: { email } });
      if (userExists) {
        return res.status(400).json({
          errors: [{ field: 'email', message: 'Email já cadastrado' }],
        });
      }

      // Cria o usuário no banco
      const user = await User.create({
        id: v4(),
        name,
        email,
        password, // campo virtual — o hook vai gerar o password_hash
        admin,
      });

      // Agora pegando os dados do usuário criado
      const { id, name: userName, email: userEmail, admin: userAdmin } = user;
      // Retorna apenas os campos desejados
      return res.status(201).json({
        id,
        name: userName,
        email: userEmail,
        admin: userAdmin,
      });
    } catch (error) {
      if (error.name === 'ValidationError') {
        // Transformar os erros do Yup em {field, message}
        const yupErrors = error.inner.map((err) => ({
          field: err.path,
          message: err.message,
        }));
        // Retorna todos os erros de validação do Yup
        return res.status(400).json({ errors: error.errors });
      }

      console.error('Erro ao criar usuário:', error);
      return res.status(500).json({ error: 'Erro no servidor' });
    }
  }
}

export default new UserController();
