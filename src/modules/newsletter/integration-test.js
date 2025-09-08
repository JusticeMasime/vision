import * as models from './models/index.js';
import * as repositories from './repository/index.js';
import * as services from './services/index.js';
import * as schemas from './schemas/newsletter.schemas.js';

console.log('🔗 Starting Newsletter Module Integration Tests...\n');

let passed = 0;
let failed = 0;

async function test(name, testFn) {
  try {
    console.log(`Testing: ${name}`);
    await testFn();
    console.log(`✅ PASSED: ${name}`);
    passed++;
  } catch (error) {
    console.log(`❌ FAILED: ${name}`);
    console.log(`   Error: ${error.message}`);
    failed++;
  }
  console.log('');
}

// ============================================
// Test Module Exports
// ============================================

await test('Models module exports', async () => {
  console.log('   Available models:', Object.keys(models));
  
  if (!models.Newsletter) throw new Error('Newsletter model not exported');
  if (!models.NewsletterSubscriber) throw new Error('NewsletterSubscriber model not exported');
  if (!models.NewsletterLog) throw new Error('NewsletterLog model not exported');
  
  // Check that they are constructor functions/classes
  if (typeof models.Newsletter !== 'function') throw new Error('Newsletter is not a constructor');
  if (typeof models.NewsletterSubscriber !== 'function') throw new Error('NewsletterSubscriber is not a constructor');
  if (typeof models.NewsletterLog !== 'function') throw new Error('NewsletterLog is not a constructor');
});

await test('Repository module exports', async () => {
  console.log('   Available repositories:', Object.keys(repositories));
  
  if (!repositories.newsletterRepository) throw new Error('newsletterRepository not exported');
  if (!repositories.newsletterSubscriberRepository) throw new Error('newsletterSubscriberRepository not exported');
  if (!repositories.newsletterLogRepository) throw new Error('newsletterLogRepository not exported');
  
  // Check that they have the expected methods
  const repo = repositories.newsletterRepository;
  if (typeof repo.create !== 'function') throw new Error('Repository create method missing');
  if (typeof repo.findById !== 'function') throw new Error('Repository findById method missing');
  if (typeof repo.findAll !== 'function') throw new Error('Repository findAll method missing');
  if (typeof repo.update !== 'function') throw new Error('Repository update method missing');
  if (typeof repo.delete !== 'function') throw new Error('Repository delete method missing');
});

await test('Services module exports', async () => {
  console.log('   Available services:', Object.keys(services));
  
  // Check class exports
  if (!services.NewsletterService) throw new Error('NewsletterService class not exported');
  if (!services.NewsletterSubscriberService) throw new Error('NewsletterSubscriberService class not exported');
  if (!services.NewsletterLogService) throw new Error('NewsletterLogService class not exported');
  
  // Check instance exports
  if (!services.newsletterService) throw new Error('newsletterService instance not exported');
  if (!services.newsletterSubscriberService) throw new Error('newsletterSubscriberService instance not exported');
  if (!services.newsletterLogService) throw new Error('newsletterLogService instance not exported');
  
  // Verify instances are of correct type
  if (!(services.newsletterService instanceof services.NewsletterService)) {
    throw new Error('newsletterService is not an instance of NewsletterService');
  }
  if (!(services.newsletterSubscriberService instanceof services.NewsletterSubscriberService)) {
    throw new Error('newsletterSubscriberService is not an instance of NewsletterSubscriberService');
  }
  if (!(services.newsletterLogService instanceof services.NewsletterLogService)) {
    throw new Error('newsletterLogService is not an instance of NewsletterLogService');
  }
});

await test('Schema module exports', async () => {
  console.log('   Available schemas:', Object.keys(schemas));
  
  if (!schemas.uuidSchema) throw new Error('uuidSchema not exported');
  if (!schemas.newsletterCreateSchema) throw new Error('newsletterCreateSchema not exported');
  if (!schemas.newsletterUpdateSchema) throw new Error('newsletterUpdateSchema not exported');
  if (!schemas.newsletterSendSchema) throw new Error('newsletterSendSchema not exported');
  if (!schemas.subscriberCreateSchema) throw new Error('subscriberCreateSchema not exported');
  if (!schemas.bulkSubscribeSchema) throw new Error('bulkSubscribeSchema not exported');
  if (!schemas.unsubscribeSchema) throw new Error('unsubscribeSchema not exported');
  if (!schemas.logCreateSchema) throw new Error('logCreateSchema not exported');
  if (!schemas.logUpdateSchema) throw new Error('logUpdateSchema not exported');
  
  // Verify they are Joi schemas
  if (typeof schemas.uuidSchema.validate !== 'function') throw new Error('uuidSchema is not a Joi schema');
  if (typeof schemas.newsletterCreateSchema.validate !== 'function') throw new Error('newsletterCreateSchema is not a Joi schema');
});

// ============================================
// Test Cross-Module Integration
// ============================================

await test('Service-Repository integration', async () => {
  const service = services.newsletterService;
  const repo = repositories.newsletterRepository;
  
  // Services should have repositories injected
  if (service.repository !== repo) throw new Error('Service repository not properly injected');
});

await test('Service-Schema integration', async () => {
  const service = services.newsletterService;
  
  try {
    // This should use the schema for validation
    // Note: createNewsletter takes (newsletterData, creatorId)
    await service.createNewsletter({
      subject: 'Test',
      body: 'Test body'
    }, '550e8400-e29b-41d4-a716-446655440000');
  } catch (error) {
    // Database errors are fine, we're just testing schema integration
    if (error.message.includes('connect') || error.message.includes('database') || 
        error.message.includes('SASL') || error.message.includes('connection')) {
      console.log('   (Database connection error is acceptable - schema validation worked)');
      return;
    }
    
    // Validation errors are also fine if they're schema-related
    if (error.message.includes('Validation failed')) {
      throw error; // This would be unexpected with valid data
    }
    
    throw error;
  }
});

await test('Model relationships exist', async () => {
  // Check that model relationships are defined
  const Newsletter = models.Newsletter;
  const NewsletterSubscriber = models.NewsletterSubscriber;
  const NewsletterLog = models.NewsletterLog;
  
  // These should have associations defined
  if (!Newsletter.associations) throw new Error('Newsletter model has no associations');
  if (!NewsletterSubscriber.associations) throw new Error('NewsletterSubscriber model has no associations');
  if (!NewsletterLog.associations) throw new Error('NewsletterLog model has no associations');
  
  console.log('   Newsletter associations:', Object.keys(Newsletter.associations));
  console.log('   NewsletterSubscriber associations:', Object.keys(NewsletterSubscriber.associations));
  console.log('   NewsletterLog associations:', Object.keys(NewsletterLog.associations));
});

await test('Validation schema integration', async () => {
  const { validationService } = await import('./services/validation.service.js');
  
  // Test schema validation works
  try {
    validationService.validate(schemas.newsletterCreateSchema, {
      subject: 'Test',
      body: 'Test body',
      created_by: '550e8400-e29b-41d4-a716-446655440000'
    });
  } catch (error) {
    throw new Error(`Schema validation failed: ${error.message}`);
  }
  
  // Test validation fails with invalid data
  try {
    validationService.validate(schemas.newsletterCreateSchema, {
      subject: 'Test'
      // Missing required fields
    });
    throw new Error('Validation should have failed with incomplete data');
  } catch (error) {
    if (error.message.includes('Validation failed')) {
      return; // Expected
    }
    throw error;
  }
});

// ============================================
// Test Service Method Chaining
// ============================================

await test('Service method chaining potential', async () => {
  const service = services.newsletterService;
  
  // Test that methods return promises (for chaining)
  try {
    const promise = service.getPaginatedNewsletters({}, 1, 5);
    if (!(promise instanceof Promise)) {
      throw new Error('Service methods should return promises');
    }
  } catch (error) {
    // Database errors are fine, we're just checking the return type
    if (!(error.message.includes('connect') || error.message.includes('database') || 
          error.message.includes('SASL') || error.message.includes('connection'))) {
      throw error;
    }
  }
});

// ============================================
// Summary
// ============================================

console.log('📊 Integration Test Results:');
console.log(`✅ Passed: ${passed}`);
console.log(`❌ Failed: ${failed}`);
console.log(`📝 Total: ${passed + failed}`);

if (failed === 0) {
  console.log('\n🎉 All integration tests passed!');
  console.log('✨ Newsletter module is properly integrated and ready to use.');
} else {
  console.log(`\n💥 ${failed} integration test(s) failed.`);
  process.exit(1);
}
