# Elasticsearch Integration - BioVision Product Service

## Overview
This document outlines the comprehensive Elasticsearch integration implemented across all endpoints in the BioVision product service. The integration provides centralized search capabilities and will enable future analytics features.

## Architecture

### Components
1. **Search Client** (`/clients/search.client.js`) - Enhanced HTTP client for search service communication
2. **Search Helpers** - Module-specific helpers for indexing and searching
3. **Sync Utility** (`/utils/elasticsearch-sync.js`) - Data synchronization and management
4. **Management Routes** (`/src/routes/elasticsearch.routes.js`) - API endpoints for ES management

### Search Service
- **URL**: `http://localhost:5001/api/search` (configurable via `SEARCH_SERVICE_URL`)
- **Index**: `biovision_search_index` (unified index for all document types)
- **Timeout**: 15 seconds (configurable via `SEARCH_SERVICE_TIMEOUT`)

## Integration by Module

### 1. Products (`/src/modules/product/`)
- **Search Helper**: `helpers/searchHelpers.js`
- **Integration**: Automatic indexing on create/update/delete operations
- **Features**: 
  - Full-text search with category filtering
  - Fallback to database search
  - Bulk indexing support
  - Product popularity tracking via Redis

### 2. Outlets (`/src/modules/outlet/`)
- **Search Helper**: `helpers/outletSearchHelpers.js`
- **Integration**: Geographic search capabilities
- **Features**:
  - Location-based search with radius filtering
  - Address and name search
  - Geo-clustering support
  - Database fallback for complex queries

### 3. Content (`/src/modules/content/`)
- **Search Helper**: `helpers/contentSearchHelpers.js`
- **Integration**: Content management with versioning
- **Features**:
  - Full-text content search
  - Status-based filtering (published/draft)
  - Category and tag-based search
  - Metadata search (keywords, descriptions)

### 4. Events (`/src/modules/events/`)
- **Search Helper**: `helpers/eventSearchHelpers.js`
- **Integration**: Event discovery and filtering
- **Features**:
  - Date range searches
  - Location-based event discovery
  - Category and type filtering
  - Featured/free/virtual event searches

### 5. Newsletters (`/src/modules/newsletter/`)
- **Search Helper**: `helpers/newsletterSearchHelpers.js`
- **Integration**: Newsletter analytics and management
- **Features**:
  - Performance-based searches (open rates, click rates)
  - Status filtering (sent/draft/scheduled)
  - Content and subject search
  - Author and campaign tracking

### 6. Surveys (`/src/modules/survey/`)
- **Search Helper**: `helpers/surveySearchHelpers.js`
- **Integration**: Survey management and analytics
- **Features**:
  - Active survey discovery
  - Difficulty and duration filtering
  - Audience targeting
  - Performance analytics

## API Endpoints

### Search Management (`/api/v1/elasticsearch/`)

#### Health & Monitoring
- `GET /health` - Elasticsearch health check
- `GET /stats` - Index statistics
- `GET /metrics` - Comprehensive metrics

#### Data Synchronization
- `POST /sync/all` - Full data sync
- `POST /sync/products` - Sync all products
- `POST /sync/outlets` - Sync all outlets
- `POST /sync/content` - Sync all content
- `POST /sync/recent` - Sync recent changes

#### Search Testing
- `GET /search/test?q=<query>&type=<type>` - Test search
- `POST /search/multi` - Multi-search testing
- `GET /suggestions/<field>?q=<query>` - Autocomplete

#### Document Management
- `GET /document/<type>/<id>` - Get specific document
- `DELETE /document/<type>/<id>` - Delete document

## Usage Examples

### Basic Search
```javascript
// Search products
GET /api/v1/products?q=laptop&category=electronics

// Search outlets near location
GET /api/v1/map?lat=40.7128&lng=-74.0060&radiusInKm=5&q=restaurant

// Search published content
GET /api/v1/content?q=tutorial&status=published
```

### Advanced Search Features
```javascript
// Multi-field product search with Elasticsearch
const results = await searchProductsWithService('smartphone', 'electronics', {
  page: 1,
  pageSize: 20,
  sortBy: '_score'
});

// Geographic outlet search
const nearbyOutlets = await searchEventsByLocation(40.7128, -74.0060, 10, 'conference');

// Newsletter performance analysis
const highPerformingNewsletters = await searchHighPerformingNewsletters(0.3); // 30%+ open rate
```

### Sync Operations
```javascript
// Full system sync
POST /api/v1/elasticsearch/sync/all

// Incremental sync (last 24 hours)
POST /api/v1/elasticsearch/sync/recent
{
  "since": "2024-08-24T00:00:00Z"
}
```

## Search Document Structure

Each document type follows a consistent structure:

```javascript
{
  "id": "product_123",
  "type": "product", // document type for filtering
  "documentId": "123", // original entity ID
  "indexedAt": "2024-08-25T12:00:00Z",
  // Entity-specific fields...
  "name": "Sample Product",
  "description": "Product description...",
  "category": "electronics",
  "tags": ["laptop", "gaming"],
  "createdAt": "2024-08-20T10:00:00Z",
  "updatedAt": "2024-08-25T11:30:00Z"
}
```

## Configuration

### Environment Variables
```bash
# Search service configuration
SEARCH_SERVICE_URL=http://localhost:5001/api/search
SEARCH_SERVICE_TIMEOUT=15000

# Index configuration
BIOVISION_SEARCH_INDEX=biovision_search_index
```

### Service Integration
The integration automatically:
1. Indexes documents on create/update operations
2. Removes documents on delete operations
3. Falls back to database queries if search fails
4. Logs all search operations and errors

## Monitoring & Maintenance

### Health Checks
```bash
# Check Elasticsearch service health
curl http://localhost:5000/api/v1/elasticsearch/health

# Get index statistics
curl http://localhost:5000/api/v1/elasticsearch/stats
```

### Data Synchronization
```bash
# Full sync (run periodically)
curl -X POST http://localhost:5000/api/v1/elasticsearch/sync/all

# Incremental sync (daily)
curl -X POST http://localhost:5000/api/v1/elasticsearch/sync/recent \
  -H "Content-Type: application/json" \
  -d '{"since": "2024-08-24T00:00:00Z"}'
```

### Validation
```bash
# Validate sync status
curl http://localhost:5000/api/v1/elasticsearch/validate
```

## Performance Benefits

1. **Faster Search**: Elasticsearch provides sub-second search responses
2. **Scalability**: Can handle millions of documents efficiently
3. **Relevance**: Advanced scoring and ranking algorithms
4. **Flexibility**: Complex filtering and aggregations
5. **Analytics**: Foundation for future analytics features

## Future Enhancements

1. **Real-time Sync**: Implement change streams for instant indexing
2. **Analytics Dashboards**: Build search analytics and insights
3. **Machine Learning**: Add recommendations and personalization
4. **Multi-language Support**: Implement language-specific analyzers
5. **Faceted Search**: Add filtering interfaces for users

## Troubleshooting

### Common Issues
1. **Search Service Down**: Check `SEARCH_SERVICE_URL` and service status
2. **Slow Searches**: Monitor index size and consider optimization
3. **Sync Failures**: Check logs and validate document formats
4. **Missing Documents**: Run full sync to ensure consistency

### Logs
All search operations are logged with appropriate levels:
- `DEBUG`: Request/response details
- `INFO`: Successful operations
- `WARN`: Fallback operations
- `ERROR`: Failed operations

## Security Considerations

1. **Access Control**: Elasticsearch management endpoints should be protected
2. **Data Validation**: All indexed data is validated before insertion
3. **Error Handling**: Sensitive information is not exposed in errors
4. **Network Security**: Use HTTPS for production deployments

This integration provides a robust foundation for search capabilities across your product service and sets the stage for advanced analytics and intelligence features.
