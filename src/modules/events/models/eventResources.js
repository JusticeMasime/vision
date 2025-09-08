import { Model, DataTypes } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

class EventResource extends Model {}

EventResource.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    event_id: {
      type: DataTypes.UUID,
      references: { model: 'tbl_events', key: 'id' }
    },
    title: DataTypes.STRING,
    resource_type: DataTypes.STRING,
    url: DataTypes.STRING,
    description: DataTypes.TEXT
  },
  {
    sequelize,
    modelName: 'EventResource',
    tableName: 'tbl_event_resources',
    timestamps: true,
    paranoid: true
  }
);

export default EventResource;
