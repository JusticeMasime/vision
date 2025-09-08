// src/modules/outlet/api/v1/controllers/outletController.js

import asyncHandler from 'express-async-handler';
import OutletService from '../../../services/OutletService.js';
import { PaginationDTO } from '../../dtos/pagination.dto.js';
import { paginationSchema } from '../../validators/pagination.validator.js';
import { formatOutletDTO } from '../../dtos/outletDTO.js';
import OutletRepository from '../../../repositories/outlet.repository.js';



const OutletController = {
  getAll: asyncHandler(async (req, res) => {
    console.log('[GetAll] Query:', req.query);

    const { error, value } = paginationSchema.validate(req.query);

    if (error) {
      console.warn('[GetAll] Validation failed:', error.details[0].message);
      return res.status(400).json({ message: error.details[0].message });
    }

    const paginationDTO = new PaginationDTO(value);
    const paginatedOutlets = await OutletService.getAllOutlets(paginationDTO);

    console.log('[GetAll] Paginated result:', paginatedOutlets);
    res.json(paginatedOutlets);
  }),

  getById: asyncHandler(async (req, res) => {
    console.log('[GetById] Params:', req.params);

    const outlet = await OutletService.getOutletById(req.params.id);

    console.log('[GetById] Result:', outlet);
    res.json(outlet);
  }),

  create: asyncHandler(async (req, res) => {
    console.log('[Create] Body:', req.body);

    const newOutlet = await OutletService.createOutlet(req.body);

    console.log('[Create] Created:', newOutlet);
    res.status(201).json(newOutlet);
  }),

  update: asyncHandler(async (req, res) => {
    console.log('[Update] Params:', req.params);
    console.log('[Update] Body:', req.body);

    const updatedOutlet = await OutletService.updateOutlet(req.params.id, req.body);

    console.log('[Update] Updated:', updatedOutlet);
    res.json(updatedOutlet);
  }),

  remove: asyncHandler(async (req, res) => {
    console.log('[Delete] Params:', req.params);

    const result = await OutletService.deleteOutlet(req.params.id);

    console.log('[Delete] Result:', result);
    res.json(result);
  }),

  findNearby: asyncHandler(async (req, res) => {
  const { lat, lng, radiusInKm = 5, name, region, status } = req.query;
  console.log('[FindNearby] Query:', req.query);

  if (!lat || !lng) {
    return res.status(400).json({ message: 'Latitude and longitude are required' });
  }

  const filters = { name, region, status };

  const outlets = await OutletService.findNearby(
    parseFloat(lat),
    parseFloat(lng),
    parseFloat(radiusInKm),
    filters
  );

  console.log('[FindNearby] Found:', outlets.length);
  res.json(outlets);
  }),


  findWithinBounds: asyncHandler(async (req, res) => {
    const { swLat, swLng, neLat, neLng } = req.query;
    console.log('[WithinBounds] Query:', req.query);

    if (!swLat || !swLng || !neLat || !neLng) {
      return res.status(400).json({ message: 'All four bounding box coordinates are required' });
    }

    const outlets = await OutletService.findWithinBounds(
      parseFloat(swLat),
      parseFloat(swLng),
      parseFloat(neLat),
      parseFloat(neLng)
    );

    console.log('[WithinBounds] Found:', outlets.length);
    res.json(outlets);
  }),

  getClustersInBounds: asyncHandler(async (req, res) => {
    const { swLat, swLng, neLat, neLng, tileSize } = req.query;
    console.log('[Clusters] Query:', req.query);

    if (!swLat || !swLng || !neLat || !neLng) {
      return res.status(400).json({ message: 'Bounding box coordinates are required' });
    }

    const clusters = await OutletService.getClustersInBounds(
      parseFloat(swLat),
      parseFloat(swLng),
      parseFloat(neLat),
      parseFloat(neLng),
      tileSize ? parseFloat(tileSize) : 0.05
    );

    console.log('[Clusters] Cluster count:', clusters.length);
    res.json({ clusters });
  })
};

  getWithProducts: asyncHandler(async (req, res) => {
    const { id } = req.params;

    const outlet = await OutletRepository.findByIdWithProducts(id);
    if (!outlet) {
      return res.status(404).json({ message: 'Outlet not found' });
    }

    const response = formatOutletDTO(outlet);
    res.json(response);
  })


export default OutletController;
