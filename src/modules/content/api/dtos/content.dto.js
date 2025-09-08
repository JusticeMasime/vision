class ContentDto {
  constructor(content) {
    this.id = content.id;
    this.type = content.type;
    this.title = content.title;
    this.slug = content.slug;
    this.excerpt = content.excerpt;
    this.body = content.body;
    this.status = content.status;
    this.published_at = content.published_at;
    this.featured_image_id = content.featured_image_id;
    this.seo_title = content.seo_title;
    this.seo_description = content.seo_description;
    this.seo_keywords = content.seo_keywords;
    this.view_count = content.view_count || 0;
    this.categories = content.categories?.map(cat => new ContentCategoryDto(cat));
    this.tags = content.tags?.map(tag => new ContentTagDto(tag));
    this.created_at = content.created_at;
    this.updated_at = content.updated_at;
  }
}

class ContentCategoryDto {
  constructor(category) {
    this.id = category.id;
    this.name = category.name;
    this.slug = category.slug;
    this.description = category.description;
    this.parent_id = category.parent_id;
  }
}

class ContentTagDto {
  constructor(tag) {
    this.id = tag.id;
    this.name = tag.name;
    this.slug = tag.slug;
  }
}

class ContentVersionDto {
  constructor(version) {
    this.id = version.id;
    this.content_id = version.content_id;
    this.version_number = version.version_number;
    this.change_log = version.change_log;
    this.created_at = version.created_at;
  }
}

module.exports = {
  ContentDto,
  ContentCategoryDto,
  ContentTagDto,
  ContentVersionDto
};
