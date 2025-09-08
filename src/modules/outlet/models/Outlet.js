// src/modules/outlet/models/Outlet.js
import { Model, DataTypes } from 'sequelize'
import sequelize from '../../../../bootstrap/db.connection.js'

class Outlet extends Model {}

Outlet.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: DataTypes.TEXT,
    address: DataTypes.STRING,
    region: DataTypes.STRING,
    location: {
      type: DataTypes.GEOGRAPHY('POINT', 4326), // PostGIS-compatible
      allowNull: false,
    },
    certifications: {
      type: DataTypes.ARRAY(DataTypes.STRING), // e.g. ['organic', 'fair_trade']
      defaultValue: [],
    },
    contactEmail: {
      type: DataTypes.STRING,
      validate: { isEmail: true },
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    status: {
      type: DataTypes.ENUM('active', 'archived'),
      defaultValue: 'active',
    },
  },
  {
    sequelize,
    modelName: 'Outlet',
    tableName: 'tbl_outlets',
    timestamps: true,
  }
)

export default Outlet
