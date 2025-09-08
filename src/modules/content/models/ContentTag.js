// src/modules/content/models/ContentTag.js
import { Model, DataTypes } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

class ContentTag extends Model {}

ContentTag.init(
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
    slug: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
      validate: {
        is: /^[a-z0-9-]+$/i, // Slug validation
      },
    },
    isFeatured: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    usageCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  },
  {
    sequelize,
    modelName: 'ContentTag',
    tableName: 'tbl_content_tags',
    timestamps: true,
    underscored: false, // Using camelCase for fields
    indexes: [
      {
        fields: ['slug'],
        unique: true,
      },
      {
        fields: ['name'],
      },
      {
        fields: ['isFeatured'],
      },
    ],
  }
);

// Define associations in a static method
ContentTag.associate = (models) => {
  ContentTag.belongsToMany(models.ContentNode, {
    through: 'tbl_content_tag_assignments',
    foreignKey: 'tagId',
    otherKey: 'contentId',
    as: 'contents',
  });
};

export default ContentTag;