import { getSearchClient } from "./../../../../clients/search.client.js";

const searchClient = getSearchClient();

// Convert newsletter entity to search document format
const newsletterToSearchDocument = (newsletter) => {
  return {
    id: newsletter.id,
    title: newsletter.title || '',
    subject: newsletter.subject || '',
    content: newsletter.content || '',
    previewText: newsletter.previewText || '',
    description: newsletter.description || '',
    status: newsletter.status || 'draft',
    templateId: newsletter.templateId,
    authorId: newsletter.authorId,
    tags: newsletter.tags || [],
    categories: newsletter.categories || [],
    segment: newsletter.segment || 'all',
    scheduledAt: newsletter.scheduledAt,
    sentAt: newsletter.sentAt,
    totalRecipients: newsletter.totalRecipients || 0,
    totalSent: newsletter.totalSent || 0,
    totalOpened: newsletter.totalOpened || 0,
    totalClicked: newsletter.totalClicked || 0,
    openRate: newsletter.openRate || 0,
    clickRate: newsletter.clickRate || 0,
    bounceRate: newsletter.bounceRate || 0,
    unsubscribeRate: newsletter.unsubscribeRate || 0,
    isRecurring: newsletter.isRecurring || false,
    recurringPattern: newsletter.recurringPattern || '',
    priority: newsletter.priority || 'normal',
    createdAt: newsletter.createdAt,
    updatedAt: newsletter.updatedAt,
    type: 'newsletter' // This is for search filtering
  };
};

// Index a newsletter in search
export const indexNewsletterInSearch = async (newsletter) => {
  try {
    const searchDocument = newsletterToSearchDocument(newsletter);
    await searchClient.indexDocument(
      "biovision_search_index",
      `newsletter_${newsletter.id}`,
      searchDocument
    );
    return { success: true, newsletterId: newsletter.id };
  } catch (err) {
    console.warn(`⚠️ Failed to index newsletter ${newsletter.id}:`, err.message);
    return { success: false, error: err.message, newsletterId: newsletter.id };
  }
};

// Remove a newsletter from search index
export const removeNewsletterFromSearch = async (newsletterId) => {
  try {
    await searchClient.deleteDocument("biovision_search_index", `newsletter_${newsletterId}`);
    return { success: true, newsletterId };
  } catch (err) {
    console.warn(`⚠️ Failed to remove newsletter ${newsletterId} from search index:`, err.message);
    return { success: false, error: err.message, newsletterId };
  }
};

// Bulk index newsletters
export const bulkIndexNewslettersInSearch = async (newsletters) => {
  try {
    const documents = newsletters.map(newsletter => ({
      id: `newsletter_${newsletter.id}`,
      document: newsletterToSearchDocument(newsletter)
    }));
    
    const result = await searchClient.bulkIndex("biovision_search_index", documents);
    return { success: true, indexed: documents.length, result };
  } catch (error) {
    console.error('Bulk indexing newsletters failed:', error);
    return { success: false, error: error.message };
  }
};

// Search newsletters using search service
export const searchNewslettersWithService = async (q, filters = {}, options = {}) => {
  try {
    const searchFilters = { type: 'newsletter', ...filters };
    
    const searchResults = await searchClient.search(q, {
      filters: JSON.stringify(searchFilters),
      fields: 'title,subject,content,previewText,tags,categories',
      sortBy: options.sortBy || '_score',
      sortOrder: options.sortOrder || 'desc',
      page: options.page || 1,
      pageSize: options.pageSize || 10,
      ...options
    });
    
    return { success: true, data: searchResults };
  } catch (error) {
    console.warn('Newsletter search service failed:', error.message);
    return { success: false, error: error.message };
  }
};

// Search newsletters by status
export const searchNewslettersByStatus = async (status, q = '', options = {}) => {
  return searchNewslettersWithService(q, { status }, options);
};

// Search sent newsletters
export const searchSentNewsletters = async (q = '', options = {}) => {
  const filters = { status: 'sent' };
  return searchNewslettersWithService(q, filters, { ...options, sortBy: 'sentAt', sortOrder: 'desc' });
};

// Search draft newsletters
export const searchDraftNewsletters = async (q = '', options = {}) => {
  return searchNewslettersWithService(q, { status: 'draft' }, options);
};

// Search scheduled newsletters
export const searchScheduledNewsletters = async (q = '', options = {}) => {
  const filters = { 
    status: 'scheduled',
    scheduledAt: { gte: new Date().toISOString() }
  };
  return searchNewslettersWithService(q, filters, { ...options, sortBy: 'scheduledAt', sortOrder: 'asc' });
};

// Search newsletters by category
export const searchNewslettersByCategory = async (category, q = '', options = {}) => {
  return searchNewslettersWithService(q, { categories: category }, options);
};

// Search newsletters by tag
export const searchNewslettersByTag = async (tag, q = '', options = {}) => {
  return searchNewslettersWithService(q, { tags: tag }, options);
};

// Search high-performing newsletters (by open rate)
export const searchHighPerformingNewsletters = async (minOpenRate = 0.2, q = '', options = {}) => {
  const filters = { 
    status: 'sent',
    openRate: { gte: minOpenRate }
  };
  return searchNewslettersWithService(q, filters, { ...options, sortBy: 'openRate', sortOrder: 'desc' });
};

// Search newsletters by author
export const searchNewslettersByAuthor = async (authorId, q = '', options = {}) => {
  return searchNewslettersWithService(q, { authorId }, options);
};

// Get newsletter suggestions/autocomplete
export const getNewsletterSuggestions = async (query) => {
  try {
    const result = await searchClient.searchSuggestions(query, 'biovision_search_index', 'title');
    return { success: true, suggestions: result.suggestions || [] };
  } catch (error) {
    console.warn('Newsletter suggestions failed:', error.message);
    return { success: false, error: error.message, suggestions: [] };
  }
};

// Advanced newsletter analytics search
export const searchNewsletterAnalytics = async (searchParams) => {
  try {
    const {
      query = '',
      startDate,
      endDate,
      minOpenRate,
      maxOpenRate,
      minClickRate,
      maxClickRate,
      status = 'sent',
      segment,
      tags,
      page = 1,
      pageSize = 10
    } = searchParams;

    const filters = { type: 'newsletter', status };
    
    if (startDate && endDate) {
      filters.sentAt = { gte: startDate, lte: endDate };
    } else if (startDate) {
      filters.sentAt = { gte: startDate };
    }
    
    if (minOpenRate !== undefined || maxOpenRate !== undefined) {
      filters.openRate = {};
      if (minOpenRate !== undefined) filters.openRate.gte = minOpenRate;
      if (maxOpenRate !== undefined) filters.openRate.lte = maxOpenRate;
    }
    
    if (minClickRate !== undefined || maxClickRate !== undefined) {
      filters.clickRate = {};
      if (minClickRate !== undefined) filters.clickRate.gte = minClickRate;
      if (maxClickRate !== undefined) filters.clickRate.lte = maxClickRate;
    }
    
    if (segment) filters.segment = segment;
    if (tags && tags.length > 0) filters.tags = tags;

    return await searchNewslettersWithService(query, filters, { page, pageSize });
  } catch (error) {
    console.warn('Newsletter analytics search failed:', error.message);
    return { success: false, error: error.message };
  }
};

// Search newsletters with performance metrics
export const searchNewslettersByPerformance = async (metric, order = 'desc', q = '', options = {}) => {
  const validMetrics = ['openRate', 'clickRate', 'totalOpened', 'totalClicked', 'totalRecipients'];
  
  if (!validMetrics.includes(metric)) {
    return { success: false, error: 'Invalid performance metric' };
  }
  
  const filters = { status: 'sent' };
  const searchOptions = { 
    ...options, 
    sortBy: metric, 
    sortOrder: order 
  };
  
  return searchNewslettersWithService(q, filters, searchOptions);
};

export default {
  indexNewsletterInSearch,
  removeNewsletterFromSearch,
  bulkIndexNewslettersInSearch,
  searchNewslettersWithService,
  searchNewslettersByStatus,
  searchSentNewsletters,
  searchDraftNewsletters,
  searchScheduledNewsletters,
  searchNewslettersByCategory,
  searchNewslettersByTag,
  searchHighPerformingNewsletters,
  searchNewslettersByAuthor,
  getNewsletterSuggestions,
  searchNewsletterAnalytics,
  searchNewslettersByPerformance
};
