import Sequelize, { Model } from 'sequelize';
import bcrypt from 'bcryptjs';

class User extends Model {
  static init(sequelize) {
    super.init(
      {
        id: {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4,
          primaryKey: true,
          allowNull: false,
        },
        name: {
          type: Sequelize.STRING,
        },
        password: {
          type: Sequelize.VIRTUAL, // campo virtual, não salva no banco
        },
        password_hash: {
          type: Sequelize.STRING,
        },
        email: {
          type: Sequelize.STRING,
          validate: {
            isEmail: { msg: 'Email inválido' },
          },
        },
        admin: {
          type: Sequelize.BOOLEAN,
          defaultValue: false,
        },
      },
      {
        sequelize,
        tableName: 'users',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at',
      },
    );

    // Hook para gerar hash antes de criar ou atualizar
    this.addHook('beforeSave', async (user) => {
      if (user.password) {
        user.password_hash = await bcrypt.hash(user.password, 8);
      }
    });

    return this;
  }
  async checkPassword(password) {
    return bcrypt.compare(password, this.password_hash);
  }
}

export default User;
