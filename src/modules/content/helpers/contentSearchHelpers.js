import { getSearchClient } from "./../../../../clients/search.client.js";

const searchClient = getSearchClient();

// Convert content entity to search document format
const contentToSearchDocument = (content) => {
  return {
    id: content.id,
    title: content.title || '',
    content: content.content || '',
    description: content.description || '',
    status: content.status || 'draft',
    authorId: content.authorId,
    categoryId: content.categoryId,
    tags: content.tags || [],
    slug: content.slug || '',
    metaDescription: content.metaDescription || '',
    metaKeywords: content.metaKeywords || '',
    publishedAt: content.publishedAt,
    createdAt: content.createdAt,
    updatedAt: content.updatedAt,
    type: 'content' // This is for search filtering
  };
};

// Index a content item in search
export const indexContentInSearch = async (content) => {
  try {
    const searchDocument = contentToSearchDocument(content);
    await searchClient.indexDocument(
      "biovision_search_index",
      `content_${content.id}`,
      searchDocument
    );
    return { success: true, contentId: content.id };
  } catch (err) {
    console.warn(`⚠️ Failed to index content ${content.id}:`, err.message);
    return { success: false, error: err.message, contentId: content.id };
  }
};

// Remove a content item from search index
export const removeContentFromSearch = async (contentId) => {
  try {
    await searchClient.deleteDocument("biovision_search_index", `content_${contentId}`);
    return { success: true, contentId };
  } catch (err) {
    console.warn(`⚠️ Failed to remove content ${contentId} from search index:`, err.message);
    return { success: false, error: err.message, contentId };
  }
};

// Bulk index content items
export const bulkIndexContentInSearch = async (contents) => {
  try {
    const documents = contents.map(content => ({
      id: `content_${content.id}`,
      document: contentToSearchDocument(content)
    }));
    
    const result = await searchClient.bulkIndex("biovision_search_index", documents);
    return { success: true, indexed: documents.length, result };
  } catch (error) {
    console.error('Bulk indexing content failed:', error);
    return { success: false, error: error.message };
  }
};

// Search content using search service
export const searchContentWithService = async (q, filters = {}, options = {}) => {
  try {
    const searchFilters = { type: 'content', ...filters };
    
    const searchResults = await searchClient.search(q, {
      filters: JSON.stringify(searchFilters),
      fields: 'title,content,description,tags,metaKeywords',
      sortBy: options.sortBy || '_score',
      sortOrder: options.sortOrder || 'desc',
      page: options.page || 1,
      pageSize: options.pageSize || 10,
      ...options
    });
    
    return { success: true, data: searchResults };
  } catch (error) {
    console.warn('Content search service failed:', error.message);
    return { success: false, error: error.message };
  }
};

// Search content by category
export const searchContentByCategory = async (categoryId, q = '', options = {}) => {
  return searchContentWithService(q, { categoryId }, options);
};

// Search published content only
export const searchPublishedContent = async (q, options = {}) => {
  return searchContentWithService(q, { status: 'published' }, options);
};

// Get content suggestions/autocomplete
export const getContentSuggestions = async (query) => {
  try {
    const result = await searchClient.searchSuggestions(query, 'biovision_search_index', 'title');
    return { success: true, suggestions: result.suggestions || [] };
  } catch (error) {
    console.warn('Content suggestions failed:', error.message);
    return { success: false, error: error.message, suggestions: [] };
  }
};

export default {
  indexContentInSearch,
  removeContentFromSearch,
  bulkIndexContentInSearch,
  searchContentWithService,
  searchContentByCategory,
  searchPublishedContent,
  getContentSuggestions
};
