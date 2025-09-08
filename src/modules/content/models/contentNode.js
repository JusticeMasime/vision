// src/modules/content/models/ContentNode.js
import { Model, DataTypes } from 'sequelize';
import sequelize from '../../../../bootstrap/db.connection.js';

class ContentNode extends Model {}

ContentNode.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    type: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    excerpt: {
      type: DataTypes.TEXT,
    },
    body: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      defaultValue: 'draft',
    },
    publishedAt: {
      type: DataTypes.DATE,
      field: 'published_at',
    },
    seoTitle: {
      type: DataTypes.STRING,
      field: 'seo_title',
    },
    seoDescription: {
      type: DataTypes.TEXT,
      field: 'seo_description',
    },
    seoKeywords: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      field: 'seo_keywords',
    },
    viewCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      field: 'view_count',
    },
    commentCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      field: 'comment_count',
    },
    authorId: {
      type: DataTypes.UUID,
      field: 'author_id',
      // references: {
      //   model: 'tbl_users',
      //   key: 'id',
      // },
    },
    featuredImageId: {
      type: DataTypes.UUID,
      field: 'featured_image_id',
      // references: {
      //   model: 'tbl_media',
      //   key: 'id',
      // },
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
    modelName: 'ContentNode',
    paranoid: true,
    tableName: 'tbl_content_nodes',
    timestamps: true, // Now using Sequelize's built-in timestamps
    indexes: [
      {
        fields: ['slug'],
        unique: true,
      },
      {
        fields: ['status'],
      },
      {
        fields: ['author_id'],
      },
      {
        fields: ['featured_image_id'],
      },
    ],
  }
);

// Define associations separately for better organization
ContentNode.associate = (models) => {
  ContentNode.belongsTo(models.User, {
    foreignKey: 'authorId',
    as: 'author',
  });
  
  ContentNode.belongsTo(models.Media, {
    foreignKey: 'featuredImageId',
    as: 'featuredImage',
  });
  
  ContentNode.hasMany(models.ContentVersion, {
    foreignKey: 'contentId',
    as: 'versions',
  });
  
  ContentNode.belongsToMany(models.ContentCategory, {
    through: 'tbl_content_category_assignments',
    foreignKey: 'contentId',
    otherKey: 'categoryId',
    as: 'categories',
  });
  
  ContentNode.belongsToMany(models.ContentTag, {
    through: 'tbl_content_tag_assignments',
    foreignKey: 'contentId',
    otherKey: 'tagId',
    as: 'tags',
  });
  
  ContentNode.hasMany(models.ContentComment, {
    foreignKey: 'contentId',
    as: 'comments',
  });
  
  ContentNode.hasMany(models.ContentRating, {
    foreignKey: 'contentId',
    as: 'ratings',
  });
};

export default ContentNode;