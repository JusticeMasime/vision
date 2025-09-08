import OutletRepository from '../repositories/outlet.repository.js';
import { dtoToOutletEntity } from '../adapters/dtoToOutletEntity.adapter.js';
import { outletEntityToResponse } from '../entities/Outlet.entity.js';

class OutletService {
  static async getAllOutlets(paginationDTO) {
    const { page, limit } = paginationDTO;
    const offset = (page - 1) * limit;

    console.log('[OutletService] Fetching outlets with pagination:', { page, limit });

    const { rows, count } = await OutletRepository.findPaginated({ offset, limit });

    return {
      data: rows.map(outletEntityToResponse),
      pagination: {
        total: count,
        page,
        limit,
        totalPages: Math.ceil(count / limit)
      }
    };
  }

  static async getOutletById(id) {
    console.log('[OutletService] Getting outlet by ID:', id);
    const outlet = await OutletRepository.findById(id);

    if (!outlet) {
      console.warn('[OutletService] Outlet not found for ID:', id);
      const error = new Error('Outlet not found');
      error.status = 404;
      throw error;
    }

    return outletEntityToResponse(outlet);
  }

  static async createOutlet(dto) {
    console.log('[OutletService] Creating outlet with DTO:', dto);
    const entity = dtoToOutletEntity(dto);
    const createdOutlet = await OutletRepository.create(entity);
    console.log('[OutletService] Created outlet:', createdOutlet?.id);
    return outletEntityToResponse(createdOutlet);
  }

  static async updateOutlet(id, dto) {
    console.log('[OutletService] Updating outlet ID:', id, 'with DTO:', dto);
    const existing = await OutletRepository.findById(id);

    if (!existing) {
      console.warn('[OutletService] Outlet not found for update ID:', id);
      const error = new Error('Outlet not found');
      error.status = 404;
      throw error;
    }

    // Convert update DTO to entity
    const entity = dtoToOutletEntity(dto);

    // If location is not provided in update, preserve existing location
    if (!entity.location) {
      entity.location = existing.location;
    }

    const updatedOutlet = await OutletRepository.update(id, entity);
    return outletEntityToResponse(updatedOutlet);
  }

  static async deleteOutlet(id) {
    console.log('[OutletService] Deleting outlet ID:', id);
    const outlet = await OutletRepository.findById(id);

    if (!outlet) {
      console.warn('[OutletService] Outlet not found for delete ID:', id);
      const error = new Error('Outlet not found');
      error.status = 404;
      throw error;
    }

    await OutletRepository.delete(id);
    return { message: 'Outlet deleted successfully' };
  }

  static async findNearby(lat, lng, radiusInKm = 5, filters = {}) {
    console.log('[OutletService] Finding nearby outlets at:', { lat, lng, radiusInKm, filters });
    const nearbyOutlets = await OutletRepository.findNearby(lat, lng, radiusInKm, filters);
    return nearbyOutlets.map(outletEntityToResponse);
  }

  static async findWithinBounds(swLat, swLng, neLat, neLng) {
    console.log('[OutletService] Finding outlets within bounds:', {
      swLat, swLng, neLat, neLng
    });

    const outlets = await OutletRepository.findWithinBounds(swLat, swLng, neLat, neLng);
    return outlets.map(outletEntityToResponse);
  }

  static async getClustersInBounds(swLat, swLng, neLat, neLng, tileSize = 0.05) {
    console.log('[OutletService] Clustering within bounds:', {
      swLat, swLng, neLat, neLng, tileSize
    });

    const rawOutlets = await OutletRepository.findOutletIdsInBounds(swLat, swLng, neLat, neLng);

    const clusters = {};

    for (const outlet of rawOutlets) {
      const lat = parseFloat(outlet.latitude);
      const lng = parseFloat(outlet.longitude);
      const tileX = Math.floor(lng / tileSize);
      const tileY = Math.floor(lat / tileSize);
      const tileKey = `${tileX}_${tileY}`;

      if (!clusters[tileKey]) {
        clusters[tileKey] = {
          tileKey,
          outletIds: [],
          centerSum: { lat: 0, lng: 0 },
          count: 0
        };
      }

      clusters[tileKey].outletIds.push(outlet.id);
      clusters[tileKey].centerSum.lat += lat;
      clusters[tileKey].centerSum.lng += lng;
      clusters[tileKey].count += 1;
    }

    const result = Object.values(clusters).map(cluster => ({
      tileKey: cluster.tileKey,
      count: cluster.count,
      outletIds: cluster.outletIds,
      center: {
        lat: cluster.centerSum.lat / cluster.count,
        lng: cluster.centerSum.lng / cluster.count
      }
    }));

    console.log('[OutletService] Cluster count:', result.length);
    return result;
  }
}

export default OutletService;
