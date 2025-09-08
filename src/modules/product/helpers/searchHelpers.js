import { getSearchClient } from "./../../../../clients/search.client.js";
import { formatProductDTO } from './../../product/api/dtos/productDTO.js';

const searchClient = getSearchClient();

// Index a product in search
export const indexProductInSearch = async (product) => {
  try {
    const dto = formatProductDTO(product);
    await searchClient.indexDocument(
      "biovision_search_index",
      product.id.toString(),
      {
        ...dto,
        type: 'product',
        createdAt: product.createdAt,
        updatedAt: product.updatedAt
      }
    );
    return { success: true, productId: product.id };
  } catch (err) {
    console.warn(`⚠️ Failed to index product ${product.id}:`, err.message);
    return { success: false, error: err.message, productId: product.id };
  }
};

// Remove a product from search index
export const removeProductFromSearch = async (productId) => {
  try {
    await searchClient.deleteDocument("biovision_search_index", productId.toString());
    return { success: true, productId };
  } catch (err) {
    console.warn(`⚠️ Failed to remove product ${productId} from search index:`, err.message);
    return { success: false, error: err.message, productId };
  }
};

// Bulk index products
export const bulkIndexProductsInSearch = async (products) => {
  try {
    const documents = products.map(product => ({
      id: product.id.toString(),
      document: {
        ...formatProductDTO(product),
        type: 'product',
        createdAt: product.createdAt,
        updatedAt: product.updatedAt
      }
    }));
    
    const result = await searchClient.bulkIndex("biovision_search_index", documents);
    return { success: true, indexed: documents.length, result };
  } catch (error) {
    console.error('Bulk indexing failed:', error);
    return { success: false, error: error.message };
  }
};

// Search products using search service
export const searchProductsWithService = async (q, category, options = {}) => {
  try {
    const filters = { type: 'product' };
    if (category) filters.categoryId = category;
    
    const searchResults = await searchClient.search(q, {
      filters: JSON.stringify(filters),
      fields: 'name,description,category,tags',
      sortBy: '_score',
      sortOrder: 'desc',
      ...options
    });
    
    return { success: true, data: searchResults };
  } catch (error) {
    console.warn('Search service failed:', error.message);
    return { success: false, error: error.message };
  }
};

// Check search service health
export const checkSearchHealth = async () => {
  try {
    const health = await searchClient.health();
    return { status: 'healthy', data: health };
  } catch (error) {
    return { status: 'unhealthy', error: error.message };
  }
};