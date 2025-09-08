import { Model, DataTypes } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

class Event extends Model {}

Event.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    slug: {
      type: DataTypes.STRING,
      unique: true
    },
    description: DataTypes.TEXT,
    event_type: DataTypes.STRING,
    start_datetime: DataTypes.DATE,
    end_datetime: DataTypes.DATE,
    is_recurring: DataTypes.BOOLEAN,
    recurrence_pattern: DataTypes.STRING,
    location_type: DataTypes.STRING,
    physical_address: DataTypes.STRING,
    virtual_meeting_url: DataTypes.STRING,
    organizer_id: {
      type: DataTypes.UUID,
      // references: { model: 'tbl_users', key: 'id' }
    },
    featured_image_id: {
      type: DataTypes.UUID,
      // references: { model: 'tbl_media', key: 'id' }
    },
    status: DataTypes.STRING,
    max_attendees: DataTypes.INTEGER
  },
  {
    sequelize,
    modelName: 'Event',
    tableName: 'tbl_events',
    timestamps: true,
    paranoid: true
  }
);

export default Event;
