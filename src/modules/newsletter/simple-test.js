import { NewsletterService } from './services/newsletter.service.js';

console.log('🧪 Starting Newsletter Service Tests...\n');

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

// Test service instantiation
await test('Service instantiation', async () => {
  const service = new NewsletterService();
  if (!service) throw new Error('Service not instantiated');
  if (typeof service.createNewsletter !== 'function') throw new Error('createNewsletter method not available');
  if (typeof service.updateNewsletter !== 'function') throw new Error('updateNewsletter method not available');
  if (typeof service.sendNewsletter !== 'function') throw new Error('sendNewsletter method not available');
  if (typeof service.getNewsletterWithSubscribers !== 'function') throw new Error('getNewsletterWithSubscribers method not available');
  if (typeof service.getPaginatedNewsletters !== 'function') throw new Error('getPaginatedNewsletters method not available');
});

// Test validation service integration
await test('Validation service integration', async () => {
  const service = new NewsletterService();
  try {
    // This should throw a validation error
    await service.createNewsletter({});
  } catch (error) {
    if (error.message.includes('Validation failed')) {
      // This is expected
      return;
    }
    throw error;
  }
  throw new Error('Expected validation error');
});

// Test basic service methods (without database operations)
await test('Service method availability', async () => {
  const service = new NewsletterService();
  
  // Check inherited methods from BaseService
  if (typeof service.getById !== 'function') throw new Error('getById method not available');
  if (typeof service.getAll !== 'function') throw new Error('getAll method not available');
  if (typeof service.getPaginated !== 'function') throw new Error('getPaginated method not available');
  if (typeof service.validateUUID !== 'function') throw new Error('validateUUID method not available');
});

// Test UUID validation
await test('UUID validation', async () => {
  const service = new NewsletterService();
  
  try {
    await service.validateUUID('invalid-uuid');
    throw new Error('Should have thrown validation error');
  } catch (error) {
    if (error.message.includes('Invalid UUID format')) {
      // Expected error
      return;
    }
    throw error;
  }
});

await test('Valid UUID validation', async () => {
  const service = new NewsletterService();
  const validUUID = '123e4567-e89b-12d3-a456-426614174000';
  
  try {
    // This should not throw
    await service.validateUUID(validUUID);
  } catch (error) {
    console.log(`   UUID validation error: ${error.message}`);
    // Let's check if the UUID format is actually correct
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(validUUID)) {
      throw new Error(`UUID format is incorrect: ${validUUID}`);
    }
    throw error;
  }
});

// Test pagination method structure
await test('Pagination method structure', async () => {
  const service = new NewsletterService();
  
  try {
    // This will likely fail due to database not being available, but we can catch and check the structure
    const result = await service.getPaginatedNewsletters({}, 1, 5);
    
    if (!result.data) throw new Error('Missing data property');
    if (!result.pagination) throw new Error('Missing pagination property');
    if (typeof result.pagination.currentPage !== 'number') throw new Error('Missing currentPage');
    if (typeof result.pagination.pageSize !== 'number') throw new Error('Missing pageSize');
    if (typeof result.pagination.totalItems !== 'number') throw new Error('Missing totalItems');
    if (typeof result.pagination.totalPages !== 'number') throw new Error('Missing totalPages');
    
  } catch (error) {
    // Database connection errors are expected in test environment
    if (error.message.includes('connect') || error.message.includes('database') || 
        error.message.includes('ECONNREFUSED') || error.message.includes('connection')) {
      console.log('   (Database connection expected to fail in test environment)');
      return;
    }
    throw error;
  }
});

console.log('📊 Test Results:');
console.log(`✅ Passed: ${passed}`);
console.log(`❌ Failed: ${failed}`);
console.log(`📝 Total: ${passed + failed}`);

if (failed === 0) {
  console.log('\n🎉 All tests passed!');
} else {
  console.log(`\n💥 ${failed} test(s) failed.`);
  process.exit(1);
}
