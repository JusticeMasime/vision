// src/modules/content/models/ContentComment.js
import { Model, DataTypes } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

class ContentComment extends Model {}

ContentComment.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    contentId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: 'content_id',
    },
    authorId: {
      type: DataTypes.UUID,
      allowNull: false,
      defaultValue: '1bee1780-1ee4-4715-bd26-8817a202b343',
      field: 'author_id',
    },
    parentId: {
      type: DataTypes.UUID,
      allowNull: true,
      field: 'parent_id',
    },
    body: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('pending', 'approved', 'rejected'),
      defaultValue: 'approved',
    },
    // Use camelCase for model fields with field mapping
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: 'created_at',
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: 'updated_at',
    },
    deletedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'deleted_at',
    }
  },
  {
    sequelize,
    modelName: 'ContentComment',
    tableName: 'tbl_content_comments',
    timestamps: true, // Enables automatic timestamp management
    paranoid: true, // Enables soft deletes
    indexes: [
      { fields: ['content_id'] },
      { fields: ['author_id'] },
      { fields: ['parent_id'] },
      { fields: ['created_at'] }
    ]
  }
);

// Associations would go here if needed
export default ContentComment;