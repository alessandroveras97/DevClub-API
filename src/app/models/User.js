import Sequelize, { Model } from 'sequelize';

class User extends Model {
  static init(sequelize) {
    super.init(
      {
        name: Sequelize.STRING,
        email: Sequelize.STRING,
        password_hash: Sequelize.STRING,
        admin: Sequelize.BOOLEAN, // Corrigido aqui
      },
      {
        sequelize,
        tableName: 'users',
        timestamps: true, // Ativa created_at e updated_at
        createdAt: 'created_at',
        updatedAt: 'updated_at',
      },
    );
  }
}

export default User;
