import express from 'express';
import eventCategoryController from '../controllers/eventCategory.controller.js';
import { authMiddleware } from '../../../../../../middlewares/auth.middleware.js';


// import authMiddleware from '../../../../middleware/auth.middleware.js';

const router = express.Router();
router.use(authMiddleware)

// Event Category CRUD routes
router.post('/', eventCategoryController.create);
router.get('/', eventCategoryController.getAll);
router.get('/:id', eventCategoryController.getById);
router.put('/:id', eventCategoryController.update);
router.delete('/:id', eventCategoryController.delete);

export default router;