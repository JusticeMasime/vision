// src/modules/outlet/services/outletProductAvailabilityService.js

import  getProductById  from './../../product/models/product.js';
import * as repository from '../repositories/outletProductAvailabilityRepository.js';

export const create = async (data) => {
  const product = getProductById(data.getProductById());
  if (!product.data) throw new Error('Product not found'); 
  return await repository.createAvailability(data);
};

export const getAll = async () => {
  return await repository.getAllAvailabilities();
};

export const getById = async (id) => {
  return await repository.getAvailabilityById(id);
};

export const update = async (id, updates) => {
  return await repository.updateAvailability(id, updates);
};

export const remove = async (id) => {
  return await repository.deleteAvailability(id);
};

export const unlinkProduct = async (outletId, productId) => {
  return OutletProductAvailability.destroy({
    where: { outletId, productId },
  });
};

