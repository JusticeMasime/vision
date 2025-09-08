import { DataTypes, Model } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

class Newsletter extends Model {}

Newsletter.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    subject: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    body: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'draft'
    }
  },
  {
    sequelize,
    modelName: 'Newsletter',
    tableName: 'tbl_newsletters',
    timestamps: true,
    paranoid: true
  }
);


export default Newsletter;