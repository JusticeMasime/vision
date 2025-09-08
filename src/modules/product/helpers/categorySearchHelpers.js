import getSearchClient from "./../../../../clients/search.client.js";
import { formatProductCategoryDTO } from './../../product/api/dtos/productCategoryDTO.js';

const searchClient = new getSearchClient();

// Index a product category in search
export const indexProductCategoryInSearch = async (category) => {
  try {
    const dto = formatProductCategoryDTO(category);
    await searchClient.indexDocument(
      "biovision_search_index",
      `category_${category.id}`,
      {
        ...dto,
        type: 'product_category',
        createdAt: category.createdAt,
        updatedAt: category.updatedAt
      }
    );
    return { success: true, categoryId: category.id };
  } catch (err) {
    console.warn(`⚠️ Failed to index category ${category.id}:`, err.message);
    return { success: false, error: err.message, categoryId: category.id };
  }
};

// Remove a product category from search index
export const removeProductCategoryFromSearch = async (categoryId) => {
  try {
    await searchClient.deleteDocument("biovision_search_index", `category_${categoryId}`);
    return { success: true, categoryId };
  } catch (err) {
    console.warn(`⚠️ Failed to remove category ${categoryId} from search index:`, err.message);
    return { success: false, error: err.message, categoryId };
  }
};

// Bulk index product categories
export const bulkIndexProductCategoriesInSearch = async (categories) => {
  try {
    const documents = categories.map(category => ({
      id: `category_${category.id}`,
      document: {
        ...formatProductCategoryDTO(category),
        type: 'product_category',
        createdAt: category.createdAt,
        updatedAt: category.updatedAt
      }
    }));
    
    const result = await searchClient.bulkIndex("biovision_search_index", documents);
    return { success: true, indexed: documents.length, result };
  } catch (error) {
    console.error('Bulk indexing categories failed:', error);
    return { success: false, error: error.message };
  }
};

export const searchProductCategoriesWithService = async (q, options = {}) => {
  try {
    const searchResults = await searchClient.search(q, {
      filters: JSON.stringify({ type: 'product_category' }),
      fields: 'name,description',
      sortBy: '_score',
      sortOrder: 'desc',
      ...options
    });
    
    return { success: true, data: searchResults };
  } catch (error) {
    console.warn('Category search service failed:', error.message);
    return { success: false, error: error.message };
  }
};