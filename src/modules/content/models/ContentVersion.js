// src/modules/content/models/ContentVersion.js
import { Model, DataTypes } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

class ContentVersion extends Model {}

ContentVersion.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    contentId: { // add this
      type: DataTypes.UUID,
      allowNull: false,
      field: 'content_id', // maps to DB column name
    },
    versionNumber: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'version_number', // ensures DB column matches index
    },
    changeLog: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    contentData: {
      type: DataTypes.JSONB,
      allowNull: false,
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
    modelName: 'ContentVersion',
    tableName: 'tbl_content_versions',
    timestamps: true,
    indexes: [
      {
        fields: ['content_id', 'version_number'], // now matches DB columns
        unique: true,
      },
    ],
  }
);

export default ContentVersion;
