import { Model, DataTypes } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

class EventRegistration extends Model {}

EventRegistration.init(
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
    user_id: {
      type: DataTypes.UUID,
      // references: { model: 'tbl_users', key: 'id' }
    },
    registration_date: DataTypes.DATE,
    attendance_status: DataTypes.STRING,
    feedback_submitted: DataTypes.BOOLEAN
  },
  {
    sequelize,
    
    modelName: 'EventRegistration',
    tableName: 'tbl_event_registrations',
     timestamps: true,
    paranoid: true
  }
);

export default EventRegistration;
