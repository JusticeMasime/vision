
import { DataTypes, Model } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

class EventCategory extends Model {}

EventCategory.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    color_code: DataTypes.STRING
  },
  {
    sequelize,
    modelName: 'EventCategory',
    tableName: 'tbl_event_categories',
    timestamps: true,
    paranoid: true
  }
);

export default EventCategory;
