// src/modules/outlet/models/OutletProductAvailability.js

import { Model, DataTypes } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

// Import related models
import Outlet from './Outlet.js';
import Product from '../../product/models/product.js';

class OutletProductAvailability extends Model {}

OutletProductAvailability.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  outletId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: Outlet, // ✅ use model reference
      key: 'id',
    },
    onDelete: 'CASCADE',
  },
  productId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: Product, // ✅ use model reference
      key: 'id',
    },
    onDelete: 'CASCADE',
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  currency: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'KES',
  },
  availability: {
    type: DataTypes.ENUM('in_stock', 'out_of_stock', 'discontinued'),
    allowNull: false,
    defaultValue: 'in_stock',
  },
}, {
  sequelize,
  modelName: 'OutletProductAvailability',
  tableName: 'tbl_outlet_product_availability',
  timestamps: true,
});

export default OutletProductAvailability;
