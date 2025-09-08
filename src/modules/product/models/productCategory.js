// src/modules/product/models/productCategory.js

import { Model, DataTypes } from 'sequelize';
import sequelize from "../../../../bootstrap/db.connection.js";

class ProductCategory extends Model {}

ProductCategory.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: { notEmpty: true }
    },
    deletedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: null,
      field: 'deleted_at'
    }
  },
  {
    sequelize,
    modelName: 'ProductCategory',
    tableName: 'tbl_product_categories',
    timestamps: true,
    paranoid: true
  }
);

export default ProductCategory;
