import { DataTypes, Model } from 'sequelize';
import sequelize from './../../../../bootstrap/db.connection.js';

class Survey extends Model {}

Survey.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    title: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT
    },
    status: {
      type: DataTypes.STRING,
      defaultValue: 'draft'
    },
    is_public: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    requires_login: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    start_date: {
      type: DataTypes.DATEONLY
    },
    end_date: {
      type: DataTypes.DATEONLY
    }
  },
  {
    sequelize,
    modelName: 'Survey',
    tableName: 'tbl_surveys',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    paranoid: true
  }
);

export default Survey;