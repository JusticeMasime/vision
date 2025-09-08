// import {Event,EventCategory,EventCategoryAssignment,EventRegistration,EventResource } from './index.js'; 

// // =====================
// // Model Associations
// // =====================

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