// src/modules/outlet/models/OutletOperatingHour.js

import { Model, DataTypes } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';
import Outlet from './Outlet.js';


class OutletOperatingHour extends Model {}

OutletOperatingHour.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    outlet_id: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    day_of_week: {
      type: DataTypes.ENUM(
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday'
      ),
      allowNull: false,
    },
    open_time: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    closing_time: {
      type: DataTypes.TIME,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'OutletOperatingHour',
    tableName: 'tbl_outlet_operating_hours',
    timestamps: false,
  }
);


OutletOperatingHour.belongsTo(Outlet, { foreignKey: 'outlet_id' });
Outlet.hasMany(OutletOperatingHour, { foreignKey: 'outlet_id' });

export default OutletOperatingHour;
