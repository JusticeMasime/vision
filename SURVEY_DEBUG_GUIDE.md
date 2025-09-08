# Survey Module Debug Guide

## Overview
This guide documents the debugging and testing of the survey module within the product service.

## Issues Found and Fixed

### 1. Import/Export Inconsistencies
**Issue**: Mixed CommonJS and ES6 module imports/exports
- ✅ **Fixed**: Converted all exports to ES6 modules
- ✅ **Fixed**: Updated entity exports from CommonJS to ES6
- ✅ **Fixed**: Removed undefined authMiddleware reference from router

### 2. Repository Import Paths
**Issue**: Service was importing from non-existent `/repositories/` path
- ✅ **Fixed**: Corrected all repository imports to use `/repository/` path
- ✅ **Fixed**: Added missing methods to repository classes
- ✅ **Fixed**: Added missing file extensions in model imports

### 3. Database Models
**Issue**: Missing foreign key fields and associations
- ✅ **Fixed**: Added survey_id foreign key to SurveySection model
- ✅ **Fixed**: Added section_id foreign key to SurveyQuestion model  
- ✅ **Fixed**: Corrected model associations in index.js
- ✅ **Fixed**: Imported survey models in main index.js

### 4. Testing Setup
**Issue**: No proper test environment
- ✅ **Fixed**: Installed Jest, Babel, and Supertest
- ✅ **Fixed**: Created Jest configuration
- ✅ **Fixed**: Set up Babel for ES6 module transformation
- ✅ **Fixed**: Created comprehensive unit tests with proper mocking
- ✅ **Fixed**: Created integration tests for API endpoints

## File Structure

```
src/modules/survey/
├── api/
│   ├── v1/
│   │   ├── controllers/survey.controller.js
│   │   └── routes/survey.router.js
│   └── validators/survey.validator.js
├── entities/survey.entity.js
├── models/
│   ├── index.js                    # Model associations
│   ├── surveys.js
│   ├── survey-sections.js
│   ├── survey-questions.js
│   ├── survey-responses.js
│   ├── survey-answers.js
│   └── survey-analytics.js
├── repository/
│   ├── BaseRepository.js
│   ├── survey.repository.js
│   ├── survey-section.repository.js
│   ├── survey-question.repository.js
│   ├── survey-response.repository.js
│   ├── survey-answer.repository.js
│   └── survey-analytics.repository.js
├── services/
│   ├── survey.service.js           # Main service
│   └── validation.service.js       # Validation wrapper
└── tests/
    ├── unit/
    │   ├── survey.service.test.js
    │   └── survey.service.improved.test.js
    └── integration/
        └── survey.api.test.js
```

## API Endpoints

### Survey CRUD
- `POST /api/v1/surveys/surveys` - Create survey
- `GET /api/v1/surveys/surveys` - List surveys (with filters)
- `GET /api/v1/surveys/surveys/:id` - Get survey by ID
- `PUT /api/v1/surveys/surveys/:id` - Update survey
- `DELETE /api/v1/surveys/surveys/:id` - Delete survey

### Sections
- `POST /api/v1/surveys/sections` - Create section
- `PUT /api/v1/surveys/surveys/:surveyId/sections/reorder` - Reorder sections

### Questions
- `POST /api/v1/surveys/questions` - Create question
- `PUT /api/v1/surveys/sections/:sectionId/questions/reorder` - Reorder questions

### Responses
- `POST /api/v1/surveys/surveys/:surveyId/responses` - Start response
- `POST /api/v1/surveys/responses/:responseId/submit` - Submit response

### Analytics
- `GET /api/v1/surveys/surveys/:surveyId/analytics` - Survey analytics
- `GET /api/v1/surveys/questions/:questionId/analytics` - Question analytics

## Testing Commands

```bash
# Run all tests
npm test

# Run unit tests only
npm run test:unit

# Run integration tests only
npm run test:integration

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

## Environment Setup

1. **Database**: Ensure PostgreSQL is running and configured
2. **Redis**: Ensure Redis is running for caching
3. **Environment Variables**: Create `.env` file with:
   ```
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=product_service_db
   DB_USER=your_user
   DB_PASS=your_password
   REDIS_HOST=localhost
   REDIS_PORT=6379
   ```

## Running the Application

```bash
# Development mode
npm run dev

# Production mode
npm start
```

## Database Tables Created

When you start the application, Sequelize will auto-create these tables:

1. `tbl_surveys` - Main survey table
2. `tbl_survey_sections` - Survey sections
3. `tbl_survey_questions` - Questions within sections
4. `tbl_survey_responses` - User responses to surveys
5. `tbl_survey_answers` - Individual answers to questions
6. `tbl_survey_analytics` - Analytics data

## Common Issues and Solutions

### Issue: Jest Module Resolution
**Problem**: Jest cannot resolve ES6 modules
**Solution**: Babel configuration is set up to transform ES6 modules

### Issue: Database Connection
**Problem**: Cannot connect to PostgreSQL
**Solution**: Check your database credentials in `.env` file

### Issue: Missing Dependencies
**Problem**: Import errors for repositories/services
**Solution**: All import paths have been fixed to use correct relative paths

### Issue: Validation Errors
**Problem**: Joi validation failures
**Solution**: Check the validator schemas in `api/validators/survey.validator.js`

## Security Considerations

1. **Input Validation**: All inputs are validated using Joi schemas
2. **SQL Injection**: Using Sequelize ORM prevents direct SQL injection
3. **Authentication**: Auth middleware placeholder exists (currently commented out)
4. **CORS**: Configured in main app.js

## Performance Considerations

1. **Database Indexes**: Should be added to foreign key fields
2. **Pagination**: Not yet implemented for list endpoints
3. **Caching**: Redis client is available but not yet utilized
4. **Query Optimization**: Consider eager loading for related data

## Next Steps for Production

1. Enable authentication middleware
2. Add proper logging with Winston
3. Implement pagination for list endpoints
4. Add database indexes for performance
5. Set up proper error monitoring
6. Add rate limiting
7. Implement caching strategies
8. Set up database migrations instead of auto-sync

## Testing Coverage

Current test coverage includes:
- ✅ Unit tests for survey service methods
- ✅ Integration tests for API endpoints
- ✅ Error handling scenarios
- ✅ Validation testing
- 🔄 Database integration tests (pending database setup)

## Debugging Tips

1. **Check Logs**: Application uses console logging, consider adding Winston
2. **Database Issues**: Use Sequelize logging to debug SQL queries
3. **Test Failures**: Run tests individually to isolate issues
4. **Module Resolution**: Check import paths if seeing "cannot resolve module" errors
5. **Validation Issues**: Check Joi schema definitions in validators

## Contact Information

For questions about this debugging guide or the survey module implementation, please refer to the git commit history or contact the development team.
