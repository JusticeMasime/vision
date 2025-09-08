// src/modules/outlet/api/v1/routers/outletRouter.js

import express from 'express';

// Controllers
import OutletController from '../controllers/outletController.js';
import { geocodeAddress } from '../controllers/geocodeController.js';
import uploadOutletsCSVController from '../controllers/uploadController.js';
import OutletOperatingHourController from '../controllers/OutletOperatingHourController.js';

// Middlewares
import { upload } from '../../../../../../middlewares/upload.middleware.js';
import validateBody from '../../../../../../middlewares/validate.js';

// Validators
import createOutletSchema from '../../validators/createOutlet.validator.js';
import updateOutletSchema from '../../validators/updateOutlet.validator.js';
import bulkUploadSchema from '../../validators/bulkUpload.validator.js';

const router = express.Router();

// 🌍 Spatial Endpoints
router.get('/outlets/nearby', OutletController.findNearby);
router.get('/outlets/in-bounds', OutletController.findWithinBounds);
router.get('/outlets/clusters', OutletController.getClustersInBounds);
router.post('/outlets/geocode', geocodeAddress);

// 🧾 Outlet CRUD Endpoints
router.post('/outlets', validateBody(createOutletSchema), OutletController.create);
router.get('/outlets', OutletController.getAll);
router.get('/outlets/:id', OutletController.getById);
router.patch('/outlets/:id', validateBody(updateOutletSchema), OutletController.update);
router.delete('/outlets/:id', OutletController.remove);

// 📥 Bulk Upload Endpoint
router.post(
  '/outlets/upload',
  upload.single('file'),
  validateBody(bulkUploadSchema),
  uploadOutletsCSVController.uploadCsv
);

// 🕐 Outlet Operating Hours Endpoints
router.post('/outlet-operating-hours', OutletOperatingHourController.create);
router.get('/outlet-operating-hours', OutletOperatingHourController.getAll);
router.get('/outlet-operating-hours/:id', OutletOperatingHourController.getById);
router.patch('/outlet-operating-hours/:id', OutletOperatingHourController.update);
router.delete('/outlet-operating-hours/:id', OutletOperatingHourController.remove);

export default router;
