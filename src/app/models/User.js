import Sequelize, { Model } from 'sequelize';

class User extends Model {
  static init(sequelize) {
    return super.init(
      {
        id: {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4,
          primaryKey: true,
          allowNull: false,
        },
        name: Sequelize.STRING,
        email: Sequelize.STRING,
        password_hash: Sequelize.STRING,
        admin: Sequelize.BOOLEAN,
      },
      {
        sequelize,
        tableName: 'users',
        timestamps: true, // habilita created_at e updated_at
        createdAt: 'created_at', // nome da coluna criada no banco
        updatedAt: 'updated_at',
      },
    );
  }
}

export default User;
