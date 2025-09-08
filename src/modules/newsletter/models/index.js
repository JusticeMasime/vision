import Newsletter from "./newsletter.model.js";
import NewsletterLog from "./newsletterlogs.model.js";
import NewsletterSubscriber from "./newslettersubcriber.model.js";

// Define relationships
Newsletter.hasMany(NewsletterSubscriber, {
  foreignKey: 'newsletter_id',
  as: 'subscribers'
});
NewsletterSubscriber.belongsTo(Newsletter, {
  foreignKey: 'newsletter_id',
  as: 'newsletter'
});

Newsletter.hasMany(NewsletterLog, {
  foreignKey: 'newsletter_id',
  as: 'logs'
});
NewsletterLog.belongsTo(Newsletter, {
  foreignKey: 'newsletter_id',
  as: 'newsletter'
});

// If you have a User model imported
// Newsletter.belongsTo(User, {
//   foreignKey: 'created_by',
//   as: 'creator'
// });

// NewsletterSubscriber.belongsTo(User, {
//   foreignKey: 'user_id',
//   as: 'user'
// });

export { Newsletter, NewsletterSubscriber, NewsletterLog };