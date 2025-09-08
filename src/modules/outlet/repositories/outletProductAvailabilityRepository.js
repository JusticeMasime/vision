// src/modules/outlet/repositories/outletProductAvailabilityRepository.js

import OutletProductAvailability from '../models/OutletProductAvailability.js'

export const createAvailability = async (data) => {
  console.log("Creating with data:", data);
  return await OutletProductAvailability.create(data);
};

export const getAllAvailabilities = async () => {
  return await OutletProductAvailability.findAll();
};

export const getAvailabilityById = async (id) => {
  return await OutletProductAvailability.findByPk(id);
};

export const updateAvailability = async (id, updates) => {
  const record = await OutletProductAvailability.findByPk(id);
  if (!record) return null;
  return await record.update(updates);
};

export const deleteAvailability = async (id) => {
  const record = await OutletProductAvailability.findByPk(id);
  if (!record) return null;
  await record.destroy();
  return true;
};
