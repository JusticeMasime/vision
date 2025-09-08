// In a new TransactionCoordinatorService.js
class TransactionCoordinatorService {
  constructor(sequelize) {
    this.sequelize = sequelize;
  }

  async executeInTransaction(callback) {
    const transaction = await this.sequelize.transaction();
    
    try {
      const result = await callback(transaction);
      await transaction.commit();
      return result;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }
}

// Usage example:
const coordinator = new TransactionCoordinatorService(sequelize);

await coordinator.executeInTransaction(async (transaction) => {
  const content = await contentCoreService.createContent(
    contentData, 
    authorId, 
    { transaction }
  );
  
  await contentTaxonomyService.assignCategories(
    content.id, 
    categoryIds, 
    { transaction }
  );
  
  return content;
});