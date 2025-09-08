// repositories/BaseRepository.js
export class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  async create(data, options = {}) {
    return await this.model.create(data, options);
  }

  async findById(id, options = {}) {
    return await this.model.findByPk(id, options);
  }

  async findAll(filters = {}, options = {}) {
    return await this.model.findAll({ 
      where: filters,
      ...options
    });
  }

  async findAndCountAll(filters = {}, options = {}) {
    return await this.model.findAndCountAll({
      where: filters,
      ...options
    });
  }

  async update(id, data, options = {}) {
    const record = await this.model.findByPk(id, options);
    if (!record) return null;
    return await record.update(data, options);
  }

  async delete(filters, options = {}) {
    // Support both id and filter-based deletion
    if (typeof filters === 'string' || typeof filters === 'number') {
      // ID-based deletion
      const record = await this.model.findByPk(filters, options);
      if (!record) return null;
      await record.destroy(options);
      return record;
    } else {
      // Filter-based deletion
      return await this.model.destroy({
        where: filters,
        ...options
      });
    }
  }
}