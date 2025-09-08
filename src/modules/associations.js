// src/modules/product/models/associations.js

import { Product, ProductCategory,OutletProductAvailability } from './product/models/index.js'; 


/// One-to-Many: Category → Products
Product.belongsTo(ProductCategory, { foreignKey: 'categoryId' });
ProductCategory.hasMany(Product, { foreignKey: 'categoryId' });

// Define the association
OutletOperatingHour.belongsTo(Outlet, { foreignKey: 'outlet_id' });
Outlet.hasMany(OutletOperatingHour, { foreignKey: 'outlet_id' });

/// One-to-Many: Product → OutletProductAvailability
Product.hasMany(OutletProductAvailability, { foreignKey: 'productId', as: 'availability' });
OutletProductAvailability.belongsTo(Product, { foreignKey: 'productId' });


// src/modules/shared/models/associations.js

import Outlet from './';
import OutletOperatingHour from './outlet/models/OutletOperatingHour.js';

import Product from './product/models/product.js';
import ProductCategory from './product/models/productCategory.js';
import Event from './events/models/events.js';
import EventCategory from './events/models/eventCategories.js';
import EventCategoryAssignment from './events/models/eventCategoryAssignments.js';
import EventRegistration from './events/models/eventRegistrations.js';
import EventResource from './events/models/eventResources.js';

// ---------------------
// Product & Category
// ---------------------
Product.belongsTo(ProductCategory, {
  foreignKey: 'categoryId',
  as: 'category',
});
ProductCategory.hasMany(Product, {
  foreignKey: 'categoryId',
  as: 'products',
});

// ---------------------
// Outlet & Operating Hours
// ---------------------
Outlet.hasMany(OutletOperatingHour, {
  foreignKey: 'outlet_id',
  as: 'operatingHours',
});
OutletOperatingHour.belongsTo(Outlet, {
  foreignKey: 'outlet_id',
  as: 'outlet',
});

// ---------------------
// Outlet & Product Availability
// ---------------------
Outlet.hasMany(OutletProductAvailability, {
  foreignKey: 'outletId',
  as: 'productAvailabilities',
});
OutletProductAvailability.belongsTo(Outlet, {
  foreignKey: 'outletId',
  as: 'outlet',
});

Product.hasMany(OutletProductAvailability, {
  foreignKey: 'productId',
  as: 'outletAvailabilities',
});
OutletProductAvailability.belongsTo(Product, {
  foreignKey: 'productId',
  as: 'product',
});


// // Event ↔ EventCategoryAssignment (Many-to-Many via assignment table)
// Event.belongsToMany(EventCategory, {
//   through: EventCategoryAssignment,
//   foreignKey: 'event_id',
//   otherKey: 'category_id',
//   as: 'categories'
// });

// EventCategory.belongsToMany(Event, {
//   through: EventCategoryAssignment,
//   foreignKey: 'category_id',
//   otherKey: 'event_id',
//   as: 'events'
// });

// // Event ↔ EventRegistration (One-to-Many)
// Event.hasMany(EventRegistration, {
//   foreignKey: 'event_id',
//   as: 'registrations'
// });
// EventRegistration.belongsTo(Event, {
//   foreignKey: 'event_id',
//   as: 'event'
// });

// // Event ↔ EventResource (One-to-Many)
// Event.hasMany(EventResource, {
//   foreignKey: 'event_id',
//   as: 'resources'
// });
// EventResource.belongsTo(Event, {
//   foreignKey: 'event_id',
//   as: 'event'
// });

// // EventCategoryAssignment belongs to Event and EventCategory
// EventCategoryAssignment.belongsTo(Event, {
//   foreignKey: 'event_id',
//   as: 'event'
// });
// EventCategoryAssignment.belongsTo(EventCategory, {
//   foreignKey: 'category_id',
//   as: 'category'
// });
