// src/modules/product/models/product.js

import { Model, DataTypes } from 'sequelize';
import sequelize from "../../../../bootstrap/db.connection.js";

class Product extends Model {}

Product.init(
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
    description: DataTypes.TEXT,
    short_description: DataTypes.TEXT,
    certification_status: DataTypes.STRING,
    certification_body: DataTypes.STRING,
    certification_id: DataTypes.STRING,
    certification_valid_until: DataTypes.DATE,
    is_featured: DataTypes.BOOLEAN,
    created_by: DataTypes.UUID,
    categoryId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'tbl_product_categories',
        key: 'id'
      }
      },
    },
  {
    sequelize,
    modelName: 'Product',
    tableName: 'tbl_products',
    timestamps: true,
    paranoid: true
  }
);

export default Product;
