const { ContentDto, ContentCategoryDto, ContentTagDto } = require('../api/dtos/content.dto');

class ContentAdapter {
  static toDto(content) {
    return new ContentDto(content);
  }

  static toDtoList(contentList) {
    return contentList.map(content => new ContentDto(content));
  }

  static categoryToDto(category) {
    return new ContentCategoryDto(category);
  }

  static categoriesToDtoList(categories) {
    return categories.map(category => new ContentCategoryDto(category));
  }

  static tagToDto(tag) {
    return new ContentTagDto(tag);
  }

  static tagsToDtoList(tags) {
    return tags.map(tag => new ContentTagDto(tag));
  }

  static fromCreateRequest(requestData) {
    return {
      type: requestData.type,
      title: requestData.title,
      excerpt: requestData.excerpt,
      body: requestData.body,
      status: requestData.status || 'draft',
      featured_image_id: requestData.featured_image_id,
      seo_title: requestData.seo_title,
      seo_description: requestData.seo_description,
      seo_keywords: requestData.seo_keywords,
      categories: requestData.categories || [],
      tags: requestData.tags || []
    };
  }

  static fromUpdateRequest(requestData) {
    const updateData = {};
    
    if (requestData.type !== undefined) updateData.type = requestData.type;
    if (requestData.title !== undefined) updateData.title = requestData.title;
    if (requestData.excerpt !== undefined) updateData.excerpt = requestData.excerpt;
    if (requestData.body !== undefined) updateData.body = requestData.body;
    if (requestData.status !== undefined) updateData.status = requestData.status;
    if (requestData.featured_image_id !== undefined) updateData.featured_image_id = requestData.featured_image_id;
    if (requestData.seo_title !== undefined) updateData.seo_title = requestData.seo_title;
    if (requestData.seo_description !== undefined) updateData.seo_description = requestData.seo_description;
    if (requestData.seo_keywords !== undefined) updateData.seo_keywords = requestData.seo_keywords;
    if (requestData.categories !== undefined) updateData.categories = requestData.categories;
    if (requestData.tags !== undefined) updateData.tags = requestData.tags;

    return updateData;
  }

  static fromCategoryCreateRequest(requestData) {
    return {
      name: requestData.name,
      description: requestData.description,
      parent_id: requestData.parent_id
    };
  }

  static fromTagCreateRequest(requestData) {
    return {
      name: requestData.name
    };
  }
}

module.exports = ContentAdapter;
