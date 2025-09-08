// repositories/BaseRepository.js
class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  // Create a new record
  async create(data, options = {}) {
    try {
      return await this.model.create(data, options);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Find by ID
  async findById(id, options = {}) {
    try {
      return await this.model.findByPk(id, options);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Find all records
  async findAll(options = {}) {
    try {
      return await this.model.findAll(options);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Update a record by ID
  async update(id, data, options = {}) {
    try {
      const record = await this.findById(id);
      if (!record) {
        throw new Error('Record not found');
      }
      return await record.update(data, options);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Update records with where clause (for bulk updates)
  async updateWhere(data, options = {}) {
    try {
      return await this.model.update(data, options);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Delete a record
  async delete(id, options = {}) {
    try {
      const record = await this.findById(id);
      if (!record) {
        throw new Error('Record not found');
      }
      return await record.destroy(options);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Count records
  async count(options = {}) {
    try {
      return await this.model.count(options);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Find one record with conditions
  async findOne(conditions, options = {}) {
    try {
      return await this.model.findOne({ where: conditions, ...options });
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Find or create
  async findOrCreate(conditions, defaults = {}, options = {}) {
    try {
      return await this.model.findOrCreate({
        where: conditions,
        defaults,
        ...options,
      });
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Pagination
  async paginate({ page = 1, limit = 10, ...options }) {
    try {
      const offset = (page - 1) * limit;
      const results = await this.model.findAll({
        ...options,
        offset,
        limit,
      });
      const total = await this.count(options.where ? { where: options.where } : {});
      const totalPages = Math.ceil(total / limit);

      return {
        data: results,
        pagination: {
          total,
          totalPages,
          currentPage: page,
          limit,
        },
      };
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Error handling
  handleError(error) {
    // Custom error handling logic
    if (error.name === 'SequelizeValidationError') {
      console.error('Repository validation error:', {
        message: error.message,
        errors: error.errors?.map(e => ({
          field: e.path,
          value: e.value,
          message: e.message,
          type: e.type
        }))
      });
    } else if (error.name === 'SequelizeForeignKeyConstraintError') {
      console.error('Repository foreign key error:', {
        message: error.message,
        table: error.table,
        fields: error.fields
      });
    } else {
      console.error(`Repository error: ${error.message}`);
      console.error('Error details:', error);
    }
    throw error;
  }
}

export default BaseRepository;