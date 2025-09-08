const express = require('express');
const ContentController = require('../controllers/content.controller');
const ContentCategoryService = require('../../services/contentCategory.service');

const router = express.Router();
const contentController = new ContentController();
const contentCategoryService = new ContentCategoryService();

// Enhanced Content Routes for Easy Postman Testing

// Basic CRUD Operations
router.get('/', contentController.getAllContent);
router.get('/featured', contentController.getFeaturedContent);
router.get('/search', async (req, res, next) => {
  try {
    const { q: query, page = 1, limit = 10, category, tags } = req.query;
    
    if (!query) {
      return res.status(400).json({
        status: 'error',
        message: 'Search query is required'
      });
    }

    // Mock search implementation - replace with actual search service
    const result = {
      content: [],
      total: 0
    };
    
    res.status(200).json({
      status: 'success',
      message: 'Content search results retrieved successfully',
      data: result.content,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(result.total / limit),
        totalItems: result.total,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', contentController.getContentById);
router.get('/slug/:slug', contentController.getContentBySlug);
router.post('/', contentController.createContent);
router.put('/:id', contentController.updateContent);
router.delete('/:id', contentController.deleteContent);

// Category Operations
router.get('/categories/all', async (req, res, next) => {
  try {
    const { page = 1, limit = 10, isActive } = req.query;
    const filters = {};
    if (isActive !== undefined) {
      filters.isActive = isActive === 'true';
    }
    
    const result = await contentCategoryService.getAllCategories(filters, { 
      page: parseInt(page), 
      limit: parseInt(limit) 
    });
    
    res.status(200).json({
      status: 'success',
      message: 'Categories retrieved successfully',
      data: result.categories,
      pagination: result.pagination
    });
  } catch (error) {
    next(error);
  }
});

router.get('/categories/:categoryId', async (req, res, next) => {
  try {
    const { categoryId } = req.params;
    const category = await contentCategoryService.getCategoryById(categoryId);
    
    res.status(200).json({
      status: 'success',
      message: 'Category retrieved successfully',
      data: category
    });
  } catch (error) {
    next(error);
  }
});

router.post('/categories', async (req, res, next) => {
  try {
    const category = await contentCategoryService.createCategory(req.body);
    
    res.status(201).json({
      status: 'success',
      message: 'Category created successfully',
      data: category
    });
  } catch (error) {
    next(error);
  }
});

router.put('/categories/:categoryId', async (req, res, next) => {
  try {
    const { categoryId } = req.params;
    const category = await contentCategoryService.updateCategory(categoryId, req.body);
    
    res.status(200).json({
      status: 'success',
      message: 'Category updated successfully',
      data: category
    });
  } catch (error) {
    next(error);
  }
});

router.delete('/categories/:categoryId', async (req, res, next) => {
  try {
    const { categoryId } = req.params;
    await contentCategoryService.deleteCategory(categoryId);
    
    res.status(200).json({
      status: 'success',
      message: 'Category deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

// Content by Category
router.get('/categories/:categoryId/content', contentController.getContentByCategory);

module.exports = router;
