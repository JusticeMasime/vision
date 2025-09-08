import sequelize from '../../../bootstrap/db.connection.js';

console.log('🔍 Testing Database Connection...\n');

async function testConnection() {
  try {
    console.log('Database configuration:');
    console.log('- Host:', process.env.DB_HOST);
    console.log('- Port:', process.env.DB_PORT);
    console.log('- Database:', process.env.DB_NAME);
    console.log('- Username:', process.env.DB_USERNAME);
    console.log('- Password:', process.env.DB_PASSWORD ? '[SET]' : '[NOT SET]');
    console.log('- Password type:', typeof process.env.DB_PASSWORD);
    console.log('- Password length:', process.env.DB_PASSWORD ? process.env.DB_PASSWORD.length : 0);
    console.log('');

    console.log('Attempting to authenticate...');
    await sequelize.authenticate();
    console.log('✅ Database connection successful!');
    
    console.log('\nTesting query execution...');
    const [results] = await sequelize.query('SELECT version();');
    console.log('✅ Database version:', results[0].version);
    
  } catch (error) {
    console.log('❌ Database connection failed:');
    console.log('Error type:', error.constructor.name);
    console.log('Error message:', error.message);
    
    if (error.original) {
      console.log('Original error:', error.original.message);
    }
    
    // Provide troubleshooting suggestions
    console.log('\n💡 Troubleshooting suggestions:');
    console.log('1. Check if PostgreSQL is running:');
    console.log('   - Windows: Check Services or run `pg_ctl status`');
    console.log('2. Verify connection details:');
    console.log('   - Host: localhost (or your PostgreSQL host)');
    console.log('   - Port: 5432 (default PostgreSQL port)');
    console.log('   - Database: biovision (must exist)');
    console.log('   - Username: postgres (must exist)');
    console.log('   - Password: codename (must be correct)');
    console.log('3. Try connecting manually with psql:');
    console.log('   psql -h localhost -p 5432 -U postgres -d biovision');
    
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

testConnection();
