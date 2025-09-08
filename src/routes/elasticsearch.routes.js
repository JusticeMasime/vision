// src/routes/elasticsearch.routes.js
import { Router } from 'express';
import { getElasticsearchSyncUtility } from '../../utils/elasticsearch-sync.js';
import { getSearchClient } from '../../clients/search.client.js';
import asyncHandler from 'express-async-handler';

const router = Router();
const syncUtility = getElasticsearchSyncUtility();
const searchClient = getSearchClient();

// ==================== HEALTH & STATUS ====================

/**
 * @route GET /elasticsearch/health
 * @desc Check Elasticsearch health
 * @access Public
 */
router.get('/health', asyncHandler(async (req, res) => {
  const health = await syncUtility.healthCheck();
  res.status(health.status === 'healthy' ? 200 : 503).json({
    success: health.status === 'healthy',
    ...health
  });
}));

/**
 * @route GET /elasticsearch/stats
 * @desc Get index statistics
 * @access Public
 */
router.get('/stats', asyncHandler(async (req, res) => {
  const stats = await syncUtility.getIndexStats();
  res.json({
    success: stats.success,
    ...stats
  });
}));

/**
 * @route GET /elasticsearch/metrics
 * @desc Get comprehensive search metrics
 * @access Public
 */
router.get('/metrics', asyncHandler(async (req, res) => {
  const metrics = await syncUtility.getSearchMetrics();
  res.json(metrics);
}));

// ==================== SYNC OPERATIONS ====================

/**
 * @route POST /elasticsearch/sync/all
 * @desc Sync all data to Elasticsearch
 * @access Private (should be protected)
 */
router.post('/sync/all', asyncHandler(async (req, res) => {
  const result = await syncUtility.syncAll();
  res.status(result.success ? 200 : 207).json({
    message: result.success ? 'Full sync completed successfully' : 'Full sync completed with errors',
    ...result
  });
}));

/**
 * @route POST /elasticsearch/sync/products
 * @desc Sync all products to Elasticsearch
 * @access Private
 */
router.post('/sync/products', asyncHandler(async (req, res) => {
  const result = await syncUtility.syncAllProducts();
  res.status(result.success ? 200 : 500).json({
    message: result.success ? 'Product sync completed' : 'Product sync failed',
    ...result
  });
}));

/**
 * @route POST /elasticsearch/sync/outlets
 * @desc Sync all outlets to Elasticsearch
 * @access Private
 */
router.post('/sync/outlets', asyncHandler(async (req, res) => {
  const result = await syncUtility.syncAllOutlets();
  res.status(result.success ? 200 : 500).json({
    message: result.success ? 'Outlet sync completed' : 'Outlet sync failed',
    ...result
  });
}));

/**
 * @route POST /elasticsearch/sync/content
 * @desc Sync all content to Elasticsearch
 * @access Private
 */
router.post('/sync/content', asyncHandler(async (req, res) => {
  const result = await syncUtility.syncAllContent();
  res.status(result.success ? 200 : 500).json({
    message: result.success ? 'Content sync completed' : 'Content sync failed',
    ...result
  });
}));

/**
 * @route POST /elasticsearch/sync/recent
 * @desc Sync recent changes to Elasticsearch
 * @access Private
 */
router.post('/sync/recent', asyncHandler(async (req, res) => {
  const { since } = req.body;
  
  if (!since) {
    return res.status(400).json({
      success: false,
      message: 'Since date is required'
    });
  }
  
  const sinceDate = new Date(since);
  if (isNaN(sinceDate.getTime())) {
    return res.status(400).json({
      success: false,
      message: 'Invalid date format'
    });
  }
  
  const result = await syncUtility.syncRecentChanges(sinceDate);
  res.status(result.success ? 200 : 207).json({
    message: result.success ? 'Incremental sync completed' : 'Incremental sync completed with errors',
    ...result
  });
}));

// ==================== VALIDATION & MONITORING ====================

/**
 * @route GET /elasticsearch/validate
 * @desc Validate sync status between database and Elasticsearch
 * @access Private
 */
router.get('/validate', asyncHandler(async (req, res) => {
  const validation = await syncUtility.validateSync();
  res.json({
    success: validation.success,
    ...validation
  });
}));

// ==================== SEARCH TESTING ====================

/**
 * @route GET /elasticsearch/search/test
 * @desc Test search functionality
 * @access Public
 */
router.get('/search/test', asyncHandler(async (req, res) => {
  const { q = 'test', type, limit = 5 } = req.query;
  
  try {
    const filters = {};
    if (type) filters.type = type;
    
    const results = await searchClient.search(q, {
      filters: JSON.stringify(filters),
      limit: parseInt(limit)
    });
    
    res.json({
      success: true,
      query: q,
      filters,
      results: results.results || results.hits || [],
      total: results.total || 0
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
}));

/**
 * @route POST /elasticsearch/search/multi
 * @desc Test multi-search functionality
 * @access Public
 */
router.post('/search/multi', asyncHandler(async (req, res) => {
  const { searches } = req.body;
  
  if (!Array.isArray(searches)) {
    return res.status(400).json({
      success: false,
      message: 'Searches must be an array'
    });
  }
  
  try {
    const results = await searchClient.multiSearch(searches);
    res.json({
      success: true,
      results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
}));

/**
 * @route GET /elasticsearch/suggestions/:field
 * @desc Get search suggestions
 * @access Public
 */
router.get('/suggestions/:field', asyncHandler(async (req, res) => {
  const { field } = req.params;
  const { q } = req.query;
  
  if (!q) {
    return res.status(400).json({
      success: false,
      message: 'Query parameter q is required'
    });
  }
  
  try {
    const suggestions = await searchClient.searchSuggestions(q, 'biovision_search_index', field);
    res.json({
      success: true,
      field,
      query: q,
      suggestions: suggestions.suggestions || []
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
}));

// ==================== DOCUMENT MANAGEMENT ====================

/**
 * @route GET /elasticsearch/document/:type/:id
 * @desc Get a specific document from Elasticsearch
 * @access Public
 */
router.get('/document/:type/:id', asyncHandler(async (req, res) => {
  const { type, id } = req.params;
  const documentId = `${type}_${id}`;
  
  try {
    const document = await searchClient.getDocument('biovision_search_index', documentId);
    
    if (!document) {
      return res.status(404).json({
        success: false,
        message: 'Document not found'
      });
    }
    
    res.json({
      success: true,
      document
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
}));

/**
 * @route DELETE /elasticsearch/document/:type/:id
 * @desc Delete a specific document from Elasticsearch
 * @access Private
 */
router.delete('/document/:type/:id', asyncHandler(async (req, res) => {
  const { type, id } = req.params;
  const documentId = `${type}_${id}`;
  
  try {
    const result = await searchClient.deleteDocument('biovision_search_index', documentId);
    res.json({
      success: true,
      message: 'Document deleted successfully',
      result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
}));

export default router;
