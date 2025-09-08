export class BaseRepository {
  constructor(model,validator) {
    this.model = model;
   this.validator = validator
  }
  async validate(data, options = {}) {
    const { error, value } = await this.validator.validate(data, options);
    if (error) {
      throw new Error(`Validation failed: ${error.details.map(d => d.message).join(', ')}`);
    }
    return value;
  }

  async create(data) {
    const validatedData = await this.validate(data);
    return await this.model.create(validatedData);
  }

  async findById(id, options = {}) {
    return await this.model.findByPk(id, options);
  }

  async findAll(filter = {}, options = {}) {
    return await this.model.findAll({ where: filter, ...options });
  }

  async update(id, data) {
    const validatedData = await this.validate(data, { abortEarly: false });
    const record = await this.model.findByPk(id);
    if (!record) return null;
    return await record.update(validatedData);
  }

  async delete(id) {
    const record = await this.model.findByPk(id);
    if (!record) return false;
    await record.destroy();
    return true;
  }
}