// src/clients/search.client.js
import axios from 'axios';
import logger from "./../logger/logger.js"

class SearchClient {
    constructor(baseURL = process.env.SEARCH_SERVICE_URL || 'http://localhost:5001/api/search') {
        this.baseURL = baseURL;
        this.client = axios.create({
            baseURL,
            timeout: parseInt(process.env.SEARCH_SERVICE_TIMEOUT) || 10000,
            headers: {
                'Content-Type': 'application/json',
                'User-Agent': `search-client/1.0.0`
            }
        });
        
        this.setupInterceptors();
    }

    setupInterceptors() {
        // Request interceptor
        this.client.interceptors.request.use(
            (config) => {
                logger.debug(`Search API Request: ${config.method?.toUpperCase()} ${config.url}`, {
                    method: config.method,
                    url: config.url,
                    data: config.data
                });
                return config;
            },
            (error) => {
                logger.error('Search API Request Error:', error);
                return Promise.reject(error);
            }
        );

        // Response interceptor
        this.client.interceptors.response.use(
            (response) => {
                logger.debug(`Search API Response: ${response.status} ${response.config.url}`, {
                    status: response.status,
                    url: response.config.url,
                    data: response.data
                });
                return response;
            },
            (error) => {
                this.handleError(error);
                return Promise.reject(error);
            }
        );
    }

    handleError(error) {
        if (error.response) {
            // Server responded with error status
            logger.error('Search API Error Response:', {
                status: error.response.status,
                statusText: error.response.statusText,
                url: error.config.url,
                data: error.response.data
            });
        } else if (error.request) {
            // Request was made but no response received
            logger.error('Search API Network Error:', {
                message: error.message,
                url: error.config.url,
                code: error.code
            });
        } else {
            // Something else happened
            logger.error('Search API Unknown Error:', error);
        }
    }

    async search(query, options = {}) {
        try {
            const params = {
                q: query,
                ...options
            };
            
            const response = await this.client.get('', { params });
            return response.data;
        } catch (error) {
            logger.error('Search API search error:', error);
            throw this.normalizeError(error, 'search');
        }
    }

    async advancedSearch(index, searchBody) {
        try {
            const response = await this.client.post(`/${index}/search`, searchBody);
            return response.data;
        } catch (error) {
            logger.error('Search API advancedSearch error:', error);
            throw this.normalizeError(error, 'advancedSearch');
        }
    }

    async multiSearch(searches) {
        try {
            const response = await this.client.post('/multi-search', { searches });
            return response.data;
        } catch (error) {
            logger.error('Search API multiSearch error:', error);
            throw this.normalizeError(error, 'multiSearch');
        }
    }

    async searchSuggestions(query, index, field) {
        try {
            const response = await this.client.get(`/${index}/suggestions`, {
                params: { q: query, field }
            });
            return response.data;
        } catch (error) {
            logger.error('Search API searchSuggestions error:', error);
            throw this.normalizeError(error, 'searchSuggestions');
        }
    }

    async geoSearch(index, lat, lng, radius, query = '', filters = {}) {
        try {
            const response = await this.client.post(`/${index}/geo-search`, {
                location: { lat, lng, radius },
                query,
                filters
            });
            return response.data;
        } catch (error) {
            logger.error('Search API geoSearch error:', error);
            throw this.normalizeError(error, 'geoSearch');
        }
    }

    async indexDocument(index, id, document) {
        try {
            const response = await this.client.post(`/${index}/documents`, {
                id,
                document
            });
            
            return response.data;
        } catch (error) {
            logger.error('Search API indexDocument error:', error);
            throw this.normalizeError(error, 'indexDocument');
        }
    }

    async bulkIndex(index, documents) {
        try {
            const response = await this.client.post(`/${index}/documents/bulk`, {
                documents
            });
            
            return response.data;
        } catch (error) {
            logger.error('Search API bulkIndex error:', error);
            throw this.normalizeError(error, 'bulkIndex');
        }
    }

    async getDocument(index, id) {
        try {
            const response = await this.client.get(`/${index}/documents/${id}`);
            return response.data;
        } catch (error) {
            if (error.response?.status === 404) {
                return null;
            }
            logger.error('Search API getDocument error:', error);
            throw this.normalizeError(error, 'getDocument');
        }
    }

    async deleteDocument(index, id) {
        try {
            const response = await this.client.delete(`/${index}/documents/${id}`);
            return response.data;
        } catch (error) {
            if (error.response?.status === 404) {
                // Document not found - treat as success for idempotency
                return { success: true, message: "Document not found" };
            }
            logger.error('Search API deleteDocument error:', error);
            throw this.normalizeError(error, 'deleteDocument');
        }
    }

    async getStats(index) {
        try {
            const response = await this.client.get(`/${index}/stats`);
            return response.data;
        } catch (error) {
            logger.error('Search API getStats error:', error);
            throw this.normalizeError(error, 'getStats');
        }
    }

    normalizeError(error, operation) {
        if (error.response) {
            return new Error(`Search API ${operation} failed: ${error.response.status} - ${JSON.stringify(error.response.data)}`);
        } else if (error.request) {
            return new Error(`Search API ${operation} network error: ${error.message}`);
        } else {
            return new Error(`Search API ${operation} error: ${error.message}`);
        }
    }

    // Health check method
    async health() {
        try {
            const response = await this.client.get('/health', { timeout: 3000 });
            return response.data;
        } catch (error) {
            logger.error('Search API health check failed:', error);
            throw this.normalizeError(error, 'health');
        }
    }
}

// Singleton instance for sharing across the application
let searchClientInstance = null;

export function getSearchClient() {
    if (!searchClientInstance) {
        searchClientInstance = new SearchClient();
    }
    return searchClientInstance;
}

export default SearchClient;