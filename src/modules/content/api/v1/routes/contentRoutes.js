// routes/contentRoutes.js
import { Router } from 'express';
import ContentController from '../controllers/contentController.js';
import ContentCategoryController from "./../controllers/ContentCategoryController.js"
import ContentTagController from "./../controllers/ContentTagController.js"


import * as authMiddleware from './../../../../../../middlewares/auth.middleware.js';

const router = Router();
const contentController = new ContentController(); 

// Public routes
router.get('/', contentController.listContents.bind(contentController));
router.get('/:id', contentController.getContent.bind(contentController));

// // Protected routes (require authentication)
// // router.use(authMiddleware.authenticate);

// router.post('/', contentController.createContent);
router.post('/', contentController.createContent.bind(contentController));
router.put('/:id', contentController.updateContent.bind(contentController));
router.delete('/:id', contentController.deleteContent.bind(contentController));

// // Comments
// router.post('/:contentId/comments', contentController.addComment);

// // Ratings
// router.post('/:contentId/ratings', contentController.rateContent);

// Categories (admin only)
// router.use(authMiddleware.authorize('admin'));
// router.post('/categories', contentController.createCategory);
router.post('/categories', ContentCategoryController.create);


// router.post('/categories', 
// //   authMiddleware, 
// //   adminMiddleware,
//   ContentCategoryController.create
// );

// router.get('/categories/hierarchy',
//   ContentCategoryController.getHierarchy
// );

// Tag routes
router.post('/tags',
//   authMiddleware,
//   adminMiddleware,
  ContentTagController.create.bind(ContentTagController)
);

export default router;
