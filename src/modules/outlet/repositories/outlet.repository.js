
import Event from '../../events/models/events.js';
import { Outlet } from '../models/index.js';
import { Op, Sequelize, literal } from 'sequelize';
//import Product from '../../product/models/Product.js';

class OutletRepository {
  async create(outletData) {
    try {
      const result = await Event.create(outletData);
      console.log('Outlet created:', result);
      return result;
    } catch (error) {
      console.error('Error creating outlet:', error);
      throw error;
    }
  }

  async findAll() {
    try {
      const outlets = await Outlet.findAll();
      console.log('All outlets:', outlets);
      return outlets;
    } catch (error) {
      console.error('Error fetching all outlets:', error);
      throw error;
    }
  }

  async findPaginated({ offset = 0, limit = 10 }) {
    try {
      const result = await Outlet.findAndCountAll({
        offset,
        limit,
        order: [['createdAt', 'DESC']]
      });
      console.log(`Paginated outlets (offset: ${offset}, limit: ${limit}):`, result);
      return result;
    } catch (error) {
      console.error('Error fetching paginated outlets:', error);
      throw error;
    }
  }

  async findById(id) {
    try {
      const outlet = await Outlet.findByPk(id);
      console.log(`Outlet by ID (${id}):`, outlet);
      return outlet;
    } catch (error) {
      console.error(`Error finding outlet by ID (${id}):`, error);
      throw error;
    }
  }

  async update(id, updateData) {
    try {
      const outlet = await this.findById(id);
      if (!outlet) {
        console.warn(`Outlet with ID ${id} not found for update`);
        return null;
      }

      const updated = await outlet.update(updateData);
      console.log(`Updated outlet (${id}):`, updated);
      return updated;
    } catch (error) {
      console.error(`Error updating outlet (${id}):`, error);
      throw error;
    }
  }

  async delete(id) {
    try {
      const outlet = await this.findById(id);
      if (!outlet) {
        console.warn(`Outlet with ID ${id} not found for deletion`);
        return null;
      }

      await outlet.destroy();
      console.log(`Deleted outlet (${id})`);
      return true;
    } catch (error) {
      console.error(`Error deleting outlet (${id}):`, error);
      throw error;
    }
  }

  async findNearby(lat, lng, radiusInKm = 5, filters = {}) {
  try {
    const point = `ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326)`;
    const distanceColumn = literal(`ST_Distance(location, ${point})`);
    const distanceWhere = literal(`ST_DWithin(location, ${point}, ${radiusInKm * 1000})`);

    // Build Sequelize filter conditions
    const whereClause = {
      [Op.and]: [distanceWhere]
    };

    // Add optional filters dynamically
    if (filters.name) {
      whereClause[Op.and].push({
        name: { [Op.iLike]: `%${filters.name}%` }
      });
    }

    if (filters.region) {
      whereClause[Op.and].push({
        region: { [Op.iLike]: `%${filters.region}%` }
      });
    }

    if (filters.category) {
      whereClause[Op.and].push({
        category: { [Op.eq]: filters.category }
      });
    }

    const outlets = await Outlet.findAll({
      where: whereClause,
      order: [[distanceColumn, 'ASC']],
      attributes: {
        include: [[distanceColumn, 'distance_m']]
      }
    });

    console.log(`[findNearby] Found ${outlets.length} outlets near (${lat}, ${lng}) with filters`, filters);
    return outlets;
  } catch (error) {
    console.error(`Error in findNearby:`, error);
    throw error;
  }
}


  async findWithinBounds(swLat, swLng, neLat, neLng) {
    try {
      const outlets = await Outlet.findAll({
        where: {
          [Op.and]: [
            Sequelize.where(Sequelize.fn('ST_Y', Sequelize.col('location')), {
              [Op.between]: [swLat, neLat]
            }),
            Sequelize.where(Sequelize.fn('ST_X', Sequelize.col('location')), {
              [Op.between]: [swLng, neLng]
            })
          ]
        }
      });

      console.log(`Outlets within bounds:`, outlets);
      return outlets;
    } catch (error) {
      console.error(`Error finding outlets within bounds:`, error);
      throw error;
    }
  }

  async findOutletIdsInBounds(swLat, swLng, neLat, neLng) {
    try {
      const query = `
        SELECT
          id,
          ST_Y(location::geometry)::float8 AS latitude,
          ST_X(location::geometry)::float8 AS longitude
        FROM "outlets"
        WHERE location IS NOT NULL
          AND ST_Y(location::geometry) BETWEEN :swLat AND :neLat
          AND ST_X(location::geometry) BETWEEN :swLng AND :neLng
      `;


      const outlets = await Outlet.sequelize.query(query, {
        replacements: { swLat, swLng, neLat, neLng },
        type: Sequelize.QueryTypes.SELECT
      });

      console.log(`Outlet IDs in bounds:`, outlets);
      return outlets;
    } catch (error) {
      console.error(`Error finding outlet IDs in bounds:`, error);
      throw error;
    }
  }

  async findByIdWithProducts(id) {
    try {
      const outlet = await Outlet.findByPk(id, {
        include: [
          {
            model: Product,
            as: 'products',
            through: { attributes: [] }, // exclude join table details
          },
        ],
      });

      console.log(`Outlet with products by ID (${id}):`, outlet);
      return outlet;
    } catch (error) {
      console.error(`Error fetching outlet with products by ID (${id}):`, error);
      throw error;
    }
  }

}

export default new OutletRepository();
