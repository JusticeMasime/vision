import { Model, DataTypes } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

class EventCategoryAssignment extends Model {}

EventCategoryAssignment.init(
  {
    event_id: {
      type: DataTypes.UUID,
      primaryKey: true,
      references: { model: 'tbl_events', key: 'id' }
    },
    category_id: {
      type: DataTypes.UUID,
      primaryKey: true,
      references: { model: 'tbl_event_categories', key: 'id' }
    }
  },
  {
    sequelize,
   
    modelName: 'EventCategoryAssignment',
    tableName: 'tbl_event_category_assignments',
    timestamps: true,
    paranoid: true
  }
);

export default EventCategoryAssignment;
