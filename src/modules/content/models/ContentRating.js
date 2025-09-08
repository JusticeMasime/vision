// src/modules/content/models/ContentRating.js
import { Model, DataTypes } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

class ContentRating extends Model {}

ContentRating.init(
  {
    contentId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'content_id', // matches DB column
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'user_id', // matches DB column
    },
    rating: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1,
        max: 5,
      },
    },
    feedback: {
      type: DataTypes.TEXT, // Optional written feedback
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      field: 'created_at',
    },
    updatedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      field: 'updated_at',
    },
  },
  {
    sequelize,
    modelName: 'ContentRating',
    tableName: 'tbl_content_ratings',
    timestamps: true,
    indexes: [
      {
        fields: ['content_id', 'user_id'], // DB column names
        unique: true,
      },
      {
        fields: ['content_id'],
      },
    ],
  }
);

export default ContentRating;
