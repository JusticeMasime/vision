// utils/elasticsearch-sync.js
import { getSearchClient } from '../clients/search.client.js';
import logger from '../logger/logger.js';

// Import all the search helpers
import { bulkIndexProductsInSearch } from '../src/modules/product/helpers/searchHelpers.js';
import { bulkIndexOutletsInSearch } from '../src/modules/outlet/helpers/outletSearchHelpers.js';
import { bulkIndexContentInSearch } from '../src/modules/content/helpers/contentSearchHelpers.js';
import { bulkIndexEventsInSearch } from '../src/modules/events/helpers/eventSearchHelpers.js';
import { bulkIndexNewslettersInSearch } from '../src/modules/newsletter/helpers/newsletterSearchHelpers.js';
import { bulkIndexSurveysInSearch } from '../src/modules/survey/helpers/surveySearchHelpers.js';

// Import models/repositories
import { Product } from '../src/modules/product/models/index.js';
import OutletRepository from '../src/modules/outlet/repositories/outlet.repository.js';
import ContentNodeRepository from '../src/modules/content/repository/ContentNodeRepository.js';
// Add other repositories as needed

const searchClient = getSearchClient();

class ElasticsearchSyncUtility {
    constructor() {
        this.defaultIndex = 'biovision_search_index';
    }

    // ==================== HEALTH CHECK ====================
    
    async healthCheck() {
        try {
            const health = await searchClient.health();
            return { status: 'healthy', data: health };
        } catch (error) {
            logger.error('Elasticsearch health check failed:', error.message);
            return { status: 'unhealthy', error: error.message };
        }
    }

    // ==================== INDEX MANAGEMENT ====================

    async createIndex(indexName = this.defaultIndex) {
        try {
            // Note: This would need to be implemented in your search service
            // For now, we assume the index exists
            logger.info(`Index ${indexName} management - check with search service`);
            return { success: true, message: 'Index management handled by search service' };
        } catch (error) {
            logger.error(`Failed to create index ${indexName}:`, error.message);
            return { success: false, error: error.message };
        }
    }

    async deleteIndex(indexName = this.defaultIndex) {
        try {
            // This would delete all documents in the index
            // Implement with caution
            logger.warn(`Attempting to delete index: ${indexName}`);
            // Implementation would depend on search service API
            return { success: true, message: 'Index deletion would be handled by search service' };
        } catch (error) {
            logger.error(`Failed to delete index ${indexName}:`, error.message);
            return { success: false, error: error.message };
        }
    }

    async getIndexStats(indexName = this.defaultIndex) {
        try {
            const stats = await searchClient.getStats(indexName);
            return { success: true, stats };
        } catch (error) {
            logger.error(`Failed to get stats for index ${indexName}:`, error.message);
            return { success: false, error: error.message };
        }
    }

    // ==================== FULL SYNC OPERATIONS ====================

    async syncAllProducts() {
        try {
            logger.info('Starting full product sync...');
            const products = await Product.findAll({
                where: { deletedAt: null } // Only active products
            });
            
            if (products.length === 0) {
                return { success: true, indexed: 0, message: 'No products to sync' };
            }

            const result = await bulkIndexProductsInSearch(products);
            logger.info(`Product sync completed: ${result.indexed || 0} products indexed`);
            return result;
        } catch (error) {
            logger.error('Product sync failed:', error.message);
            return { success: false, error: error.message };
        }
    }

    async syncAllOutlets() {
        try {
            logger.info('Starting full outlet sync...');
            const outletRepo = new OutletRepository();
            const outlets = await outletRepo.findAll();
            
            if (outlets.length === 0) {
                return { success: true, indexed: 0, message: 'No outlets to sync' };
            }

            const result = await bulkIndexOutletsInSearch(outlets);
            logger.info(`Outlet sync completed: ${result.indexed || 0} outlets indexed`);
            return result;
        } catch (error) {
            logger.error('Outlet sync failed:', error.message);
            return { success: false, error: error.message };
        }
    }

    async syncAllContent() {
        try {
            logger.info('Starting full content sync...');
            const contentRepo = new ContentNodeRepository();
            const contents = await contentRepo.findAll({
                where: { deletedAt: null }
            });
            
            if (contents.length === 0) {
                return { success: true, indexed: 0, message: 'No content to sync' };
            }

            const result = await bulkIndexContentInSearch(contents);
            logger.info(`Content sync completed: ${result.indexed || 0} content items indexed`);
            return result;
        } catch (error) {
            logger.error('Content sync failed:', error.message);
            return { success: false, error: error.message };
        }
    }

    // async syncAllEvents() {
    //     try {
    //         logger.info('Starting full event sync...');
    //         // Implement when event repository is available
    //         const events = []; // await EventRepository.findAll();
            
    //         if (events.length === 0) {
    //             return { success: true, indexed: 0, message: 'No events to sync' };
    //         }

    //         const result = await bulkIndexEventsInSearch(events);
    //         logger.info(`Event sync completed: ${result.indexed || 0} events indexed`);
    //         return result;
    //     } catch (error) {
    //         logger.error('Event sync failed:', error.message);
    //         return { success: false, error: error.message };
    //     }
    // }

    // async syncAllNewsletters() {
    //     try {
    //         logger.info('Starting full newsletter sync...');
    //         // Implement when newsletter repository is available
    //         const newsletters = []; // await NewsletterRepository.findAll();
            
    //         if (newsletters.length === 0) {
    //             return { success: true, indexed: 0, message: 'No newsletters to sync' };
    //         }

    //         const result = await bulkIndexNewslettersInSearch(newsletters);
    //         logger.info(`Newsletter sync completed: ${result.indexed || 0} newsletters indexed`);
    //         return result;
    //     } catch (error) {
    //         logger.error('Newsletter sync failed:', error.message);
    //         return { success: false, error: error.message };
    //     }
    // }

    // async syncAllSurveys() {
    //     try {
    //         logger.info('Starting full survey sync...');
    //         // Implement when survey repository is available
    //         const surveys = []; // await SurveyRepository.findAll();
            
    //         if (surveys.length === 0) {
    //             return { success: true, indexed: 0, message: 'No surveys to sync' };
    //         }

    //         const result = await bulkIndexSurveysInSearch(surveys);
    //         logger.info(`Survey sync completed: ${result.indexed || 0} surveys indexed`);
    //         return result;
    //     } catch (error) {
    //         logger.error('Survey sync failed:', error.message);
    //         return { success: false, error: error.message };
    //     }
    // }

    // ==================== COMPREHENSIVE SYNC ====================

    async syncAll() {
        logger.info('Starting comprehensive Elasticsearch sync...');
        const results = {};
        let totalErrors = 0;

        // Sync products
        try {
            results.products = await this.syncAllProducts();
            if (!results.products.success) totalErrors++;
        } catch (error) {
            results.products = { success: false, error: error.message };
            totalErrors++;
        }

        // Sync outlets
        try {
            results.outlets = await this.syncAllOutlets();
            if (!results.outlets.success) totalErrors++;
        } catch (error) {
            results.outlets = { success: false, error: error.message };
            totalErrors++;
        }

        // Sync content
        try {
            results.content = await this.syncAllContent();
            if (!results.content.success) totalErrors++;
        } catch (error) {
            results.content = { success: false, error: error.message };
            totalErrors++;
        }

        // Add other syncs when available
        // results.events = await this.syncAllEvents();
        // results.newsletters = await this.syncAllNewsletters();
        // results.surveys = await this.syncAllSurveys();

        const summary = {
            success: totalErrors === 0,
            totalErrors,
            results,
            completedAt: new Date().toISOString()
        };

        if (totalErrors === 0) {
            logger.info('Comprehensive sync completed successfully');
        } else {
            logger.warn(`Comprehensive sync completed with ${totalErrors} errors`);
        }

        return summary;
    }

    // ==================== INCREMENTAL SYNC ====================

    async syncRecentChanges(sinceDate) {
        logger.info(`Starting incremental sync since ${sinceDate}...`);
        const results = {};
        let totalErrors = 0;

        try {
            // Sync recent products
            const recentProducts = await Product.findAll({
                where: {
                    updatedAt: { [Op.gte]: sinceDate },
                    deletedAt: null
                }
            });
            
            if (recentProducts.length > 0) {
                results.products = await bulkIndexProductsInSearch(recentProducts);
                if (!results.products.success) totalErrors++;
            } else {
                results.products = { success: true, indexed: 0, message: 'No recent products to sync' };
            }
        } catch (error) {
            results.products = { success: false, error: error.message };
            totalErrors++;
        }

        // Add similar logic for other entities...

        return {
            success: totalErrors === 0,
            totalErrors,
            results,
            sincDate: sinceDate,
            completedAt: new Date().toISOString()
        };
    }

    // ==================== VALIDATION & REPAIR ====================

    async validateSync() {
        logger.info('Starting sync validation...');
        const validation = {};

        try {
            // Count documents in database vs Elasticsearch
            const productCount = await Product.count({ where: { deletedAt: null } });
            const indexStats = await this.getIndexStats();
            
            validation.products = {
                database: productCount,
                elasticsearch: indexStats.success ? indexStats.stats.totalDocuments || 0 : 'unavailable',
                inSync: false // You'd implement logic to check if they match
            };

            // Add similar validation for other entities...
            
        } catch (error) {
            logger.error('Sync validation failed:', error.message);
            return { success: false, error: error.message };
        }

        return { success: true, validation };
    }

    // ==================== MONITORING ====================

    async getSearchMetrics() {
        try {
            const stats = await this.getIndexStats();
            const health = await this.healthCheck();
            
            return {
                health: health.status,
                indexStats: stats.success ? stats.stats : null,
                timestamp: new Date().toISOString()
            };
        } catch (error) {
            logger.error('Failed to get search metrics:', error.message);
            return { error: error.message, timestamp: new Date().toISOString() };
        }
    }
}

// Export singleton instance
let syncUtilityInstance = null;

export function getElasticsearchSyncUtility() {
    if (!syncUtilityInstance) {
        syncUtilityInstance = new ElasticsearchSyncUtility();
    }
    return syncUtilityInstance;
}

export default ElasticsearchSyncUtility;
