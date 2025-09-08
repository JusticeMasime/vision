// src/modules/content/models/ContentTagAssignment.js
import { Model, DataTypes } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

class ContentTagAssignment extends Model {}

ContentTagAssignment.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    contentId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'tbl_content_nodes',
        key: 'id'
      }
    },
    tagId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'tbl_content_tags',
        key: 'id'
      }
    }
  },
  {
    sequelize,
    modelName: 'ContentTagAssignment',
    tableName: 'tbl_content_tag_assignments',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['contentId', 'tagId'] // Prevent duplicate assignments
      },
      {
        fields: ['contentId'] // Quick lookup by content
      },
      {
        fields: ['tagId'] // Quick lookup by tag
      }
    ]
  }
);

export default ContentTagAssignment;