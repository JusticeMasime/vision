class ContentEntity {
  constructor(data) {
    this.id = data.id;
    this.type = data.type;
    this.title = data.title;
    this.slug = data.slug;
    this.excerpt = data.excerpt;
    this.body = data.body;
    this.status = data.status;
    this.published_at = data.published_at;
    this.featured_image_id = data.featured_image_id;
    this.seo_title = data.seo_title;
    this.seo_description = data.seo_description;
    this.seo_keywords = data.seo_keywords;
    this.view_count = data.view_count;
    this.categories = data.categories;
    this.tags = data.tags;
    this.created_at = data.created_at;
    this.updated_at = data.updated_at;
  }

  static fromDomain(content) {
    return new ContentEntity({
      id: content.id,
      type: content.type,
      title: content.title,
      slug: content.slug,
      excerpt: content.excerpt,
      body: content.body,
      status: content.status,
      published_at: content.published_at,
      featured_image_id: content.featured_image_id,
      seo_title: content.seo_title,
      seo_description: content.seo_description,
      seo_keywords: content.seo_keywords,
      view_count: content.view_count,
      categories: content.categories,
      tags: content.tags,
      created_at: content.created_at,
      updated_at: content.updated_at
    });
  }

  toDomain() {
    return {
      id: this.id,
      type: this.type,
      title: this.title,
      slug: this.slug,
      excerpt: this.excerpt,
      body: this.body,
      status: this.status,
      published_at: this.published_at,
      featured_image_id: this.featured_image_id,
      seo_title: this.seo_title,
      seo_description: this.seo_description,
      seo_keywords: this.seo_keywords,
      view_count: this.view_count,
      categories: this.categories,
      tags: this.tags,
      created_at: this.created_at,
      updated_at: this.updated_at
    };
  }
}

class ContentCategoryEntity {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.slug = data.slug;
    this.description = data.description;
    this.parent_id = data.parent_id;
    this.created_at = data.created_at;
    this.updated_at = data.updated_at;
  }

  static fromDomain(category) {
    return new ContentCategoryEntity({
      id: category.id,
      name: category.name,
      slug: category.slug,
      description: category.description,
      parent_id: category.parent_id,
      created_at: category.created_at,
      updated_at: category.updated_at
    });
  }

  toDomain() {
    return {
      id: this.id,
      name: this.name,
      slug: this.slug,
      description: this.description,
      parent_id: this.parent_id,
      created_at: this.created_at,
      updated_at: this.updated_at
    };
  }
}

class ContentTagEntity {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.slug = data.slug;
    this.created_at = data.created_at;
    this.updated_at = data.updated_at;
  }

  static fromDomain(tag) {
    return new ContentTagEntity({
      id: tag.id,
      name: tag.name,
      slug: tag.slug,
      created_at: tag.created_at,
      updated_at: tag.updated_at
    });
  }

  toDomain() {
    return {
      id: this.id,
      name: this.name,
      slug: this.slug,
      created_at: this.created_at,
      updated_at: this.updated_at
    };
  }
}

module.exports = {
  ContentEntity,
  ContentCategoryEntity,
  ContentTagEntity
};
