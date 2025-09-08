// base.service.js
import { Op } from 'sequelize';

export class BaseService {
  constructor(repository) {
    this.repository = repository;
  }

  async validateUUID(uuid) {
    const regex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!regex.test(uuid)) {
      throw new Error('Invalid UUID format');
    }
  }

  async getById(id, options = {}) {
    await this.validateUUID(id);
    return await this.repository.findById(id, options);
  }

  async getAll(filter = {}, options = {}) {
    return await this.repository.findAll(filter, options);
  }

  async getPaginated(filter = {}, page = 1, pageSize = 10, options = {}) {
    return await this.repository.findAllPaginated(filter, page, pageSize, options);
  }
}