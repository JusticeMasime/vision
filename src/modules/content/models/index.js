// models/index.js (or wherever you set up associations)
// These would be defined after all models are loaded

// ContentCategoryAssignment
sequelize.define('ContentCategoryAssignment', {
  content_id: {
    type: DataTypes.UUID,
    primaryKey: true,
    references: {
      model: 'content_nodes',
      key: 'id',
    },
  },
  category_id: {
    type: DataTypes.UUID,
    primaryKey: true,
    references: {
      model: 'content_categories',
      key: 'id',
    },
  },
}, {
  tableName: 'content_category_assignments',
  timestamps: false,
  underscored: true,
});

// ContentTagAssignment
sequelize.define('ContentTagAssignment', {
  content_id: {
    type: DataTypes.UUID,
    primaryKey: true,
    references: {
      model: 'content_nodes',
      key: 'id',
    },
  },
  tag_id: {
    type: DataTypes.UUID,
    primaryKey: true,
    references: {
      model: 'content_tags',
      key: 'id',
    },
  },
}, {
  tableName: 'content_tag_assignments',
  timestamps: false,
  underscored: true,
});