import { getSearchClient } from "./../../../../clients/search.client.js";

const searchClient = getSearchClient();

// Convert survey entity to search document format
const surveyToSearchDocument = (survey) => {
  return {
    id: survey.id,
    title: survey.title || '',
    description: survey.description || '',
    instructions: survey.instructions || '',
    status: survey.status || 'draft',
    type: survey.type || 'general',
    category: survey.category || '',
    authorId: survey.authorId,
    isAnonymous: survey.isAnonymous || false,
    allowMultipleResponses: survey.allowMultipleResponses || false,
    requireLogin: survey.requireLogin || false,
    isPublic: survey.isPublic || true,
    startDate: survey.startDate,
    endDate: survey.endDate,
    targetAudience: survey.targetAudience || '',
    expectedResponses: survey.expectedResponses || 0,
    actualResponses: survey.actualResponses || 0,
    completionRate: survey.completionRate || 0,
    averageTime: survey.averageTime || 0,
    tags: survey.tags || [],
    keywords: survey.keywords || [],
    priority: survey.priority || 'normal',
    difficulty: survey.difficulty || 'easy',
    estimatedMinutes: survey.estimatedMinutes || 0,
    languages: survey.languages || ['en'],
    sectors: survey.sectors || [],
    demographics: survey.demographics || {},
    incentive: survey.incentive || '',
    maxResponses: survey.maxResponses,
    createdAt: survey.createdAt,
    updatedAt: survey.updatedAt,
    type: 'survey' // This is for search filtering
  };
};

// Index a survey in search
export const indexSurveyInSearch = async (survey) => {
  try {
    const searchDocument = surveyToSearchDocument(survey);
    await searchClient.indexDocument(
      "biovision_search_index",
      `survey_${survey.id}`,
      searchDocument
    );
    return { success: true, surveyId: survey.id };
  } catch (err) {
    console.warn(`⚠️ Failed to index survey ${survey.id}:`, err.message);
    return { success: false, error: err.message, surveyId: survey.id };
  }
};

// Remove a survey from search index
export const removeSurveyFromSearch = async (surveyId) => {
  try {
    await searchClient.deleteDocument("biovision_search_index", `survey_${surveyId}`);
    return { success: true, surveyId };
  } catch (err) {
    console.warn(`⚠️ Failed to remove survey ${surveyId} from search index:`, err.message);
    return { success: false, error: err.message, surveyId };
  }
};

// Bulk index surveys
export const bulkIndexSurveysInSearch = async (surveys) => {
  try {
    const documents = surveys.map(survey => ({
      id: `survey_${survey.id}`,
      document: surveyToSearchDocument(survey)
    }));
    
    const result = await searchClient.bulkIndex("biovision_search_index", documents);
    return { success: true, indexed: documents.length, result };
  } catch (error) {
    console.error('Bulk indexing surveys failed:', error);
    return { success: false, error: error.message };
  }
};

// Search surveys using search service
export const searchSurveysWithService = async (q, filters = {}, options = {}) => {
  try {
    const searchFilters = { type: 'survey', ...filters };
    
    const searchResults = await searchClient.search(q, {
      filters: JSON.stringify(searchFilters),
      fields: 'title,description,instructions,category,tags,keywords,targetAudience',
      sortBy: options.sortBy || '_score',
      sortOrder: options.sortOrder || 'desc',
      page: options.page || 1,
      pageSize: options.pageSize || 10,
      ...options
    });
    
    return { success: true, data: searchResults };
  } catch (error) {
    console.warn('Survey search service failed:', error.message);
    return { success: false, error: error.message };
  }
};

// Search surveys by status
export const searchSurveysByStatus = async (status, q = '', options = {}) => {
  return searchSurveysWithService(q, { status }, options);
};

// Search active/published surveys
export const searchActiveSurveys = async (q = '', options = {}) => {
  const now = new Date().toISOString();
  const filters = { 
    status: 'published',
    isPublic: true,
    startDate: { lte: now },
    endDate: { gte: now }
  };
  return searchSurveysWithService(q, filters, options);
};

// Search draft surveys
export const searchDraftSurveys = async (q = '', options = {}) => {
  return searchSurveysWithService(q, { status: 'draft' }, options);
};

// Search surveys by category
export const searchSurveysByCategory = async (category, q = '', options = {}) => {
  return searchSurveysWithService(q, { category }, options);
};

// Search surveys by type
export const searchSurveysByType = async (type, q = '', options = {}) => {
  return searchSurveysWithService(q, { type }, options);
};

// Search surveys by author
export const searchSurveysByAuthor = async (authorId, q = '', options = {}) => {
  return searchSurveysWithService(q, { authorId }, options);
};

// Search surveys by target audience
export const searchSurveysByAudience = async (audience, q = '', options = {}) => {
  return searchSurveysWithService(q, { targetAudience: audience }, options);
};

// Search anonymous surveys
export const searchAnonymousSurveys = async (q = '', options = {}) => {
  return searchSurveysWithService(q, { isAnonymous: true }, options);
};

// Search surveys allowing multiple responses
export const searchMultiResponseSurveys = async (q = '', options = {}) => {
  return searchSurveysWithService(q, { allowMultipleResponses: true }, options);
};

// Search surveys by difficulty
export const searchSurveysByDifficulty = async (difficulty, q = '', options = {}) => {
  return searchSurveysWithService(q, { difficulty }, options);
};

// Search surveys by estimated time
export const searchSurveysByDuration = async (minMinutes, maxMinutes, q = '', options = {}) => {
  const filters = {};
  if (minMinutes !== undefined) filters.estimatedMinutes = { gte: minMinutes };
  if (maxMinutes !== undefined) filters.estimatedMinutes = { ...filters.estimatedMinutes, lte: maxMinutes };
  
  return searchSurveysWithService(q, filters, options);
};

// Search high-performing surveys (by completion rate)
export const searchHighPerformingSurveys = async (minCompletionRate = 0.7, q = '', options = {}) => {
  const filters = { 
    status: 'published',
    completionRate: { gte: minCompletionRate }
  };
  return searchSurveysWithService(q, filters, { ...options, sortBy: 'completionRate', sortOrder: 'desc' });
};

// Search surveys with incentives
export const searchIncentivizedSurveys = async (q = '', options = {}) => {
  // Assumes surveys with incentives have non-empty incentive field
  const filters = { incentive: { exists: true } };
  return searchSurveysWithService(q, filters, options);
};

// Get survey suggestions/autocomplete
export const getSurveySuggestions = async (query) => {
  try {
    const result = await searchClient.searchSuggestions(query, 'biovision_search_index', 'title');
    return { success: true, suggestions: result.suggestions || [] };
  } catch (error) {
    console.warn('Survey suggestions failed:', error.message);
    return { success: false, error: error.message, suggestions: [] };
  }
};

// Advanced survey search with multiple criteria
export const advancedSurveySearch = async (searchParams) => {
  try {
    const {
      query = '',
      status,
      category,
      type,
      authorId,
      isAnonymous,
      requireLogin,
      isPublic,
      startDate,
      endDate,
      minDuration,
      maxDuration,
      difficulty,
      minCompletionRate,
      maxCompletionRate,
      hasIncentive,
      targetAudience,
      tags,
      sectors,
      page = 1,
      pageSize = 10
    } = searchParams;

    const filters = { type: 'survey' };
    
    if (status) filters.status = status;
    if (category) filters.category = category;
    if (type) filters.type = type;
    if (authorId) filters.authorId = authorId;
    if (isAnonymous !== undefined) filters.isAnonymous = isAnonymous;
    if (requireLogin !== undefined) filters.requireLogin = requireLogin;
    if (isPublic !== undefined) filters.isPublic = isPublic;
    if (difficulty) filters.difficulty = difficulty;
    if (targetAudience) filters.targetAudience = targetAudience;
    if (tags && tags.length > 0) filters.tags = tags;
    if (sectors && sectors.length > 0) filters.sectors = sectors;
    
    if (startDate && endDate) {
      filters.startDate = { gte: startDate, lte: endDate };
    } else if (startDate) {
      filters.startDate = { gte: startDate };
    }
    
    if (minDuration !== undefined || maxDuration !== undefined) {
      filters.estimatedMinutes = {};
      if (minDuration !== undefined) filters.estimatedMinutes.gte = minDuration;
      if (maxDuration !== undefined) filters.estimatedMinutes.lte = maxDuration;
    }
    
    if (minCompletionRate !== undefined || maxCompletionRate !== undefined) {
      filters.completionRate = {};
      if (minCompletionRate !== undefined) filters.completionRate.gte = minCompletionRate;
      if (maxCompletionRate !== undefined) filters.completionRate.lte = maxCompletionRate;
    }
    
    if (hasIncentive !== undefined) {
      if (hasIncentive) {
        filters.incentive = { exists: true };
      } else {
        filters.incentive = { exists: false };
      }
    }

    return await searchSurveysWithService(query, filters, { page, pageSize });
  } catch (error) {
    console.warn('Advanced survey search failed:', error.message);
    return { success: false, error: error.message };
  }
};

// Search surveys by performance metrics
export const searchSurveysByPerformance = async (metric, order = 'desc', q = '', options = {}) => {
  const validMetrics = ['completionRate', 'actualResponses', 'averageTime', 'expectedResponses'];
  
  if (!validMetrics.includes(metric)) {
    return { success: false, error: 'Invalid performance metric' };
  }
  
  const filters = { status: 'published' };
  const searchOptions = { 
    ...options, 
    sortBy: metric, 
    sortOrder: order 
  };
  
  return searchSurveysWithService(q, filters, searchOptions);
};

export default {
  indexSurveyInSearch,
  removeSurveyFromSearch,
  bulkIndexSurveysInSearch,
  searchSurveysWithService,
  searchSurveysByStatus,
  searchActiveSurveys,
  searchDraftSurveys,
  searchSurveysByCategory,
  searchSurveysByType,
  searchSurveysByAuthor,
  searchSurveysByAudience,
  searchAnonymousSurveys,
  searchMultiResponseSurveys,
  searchSurveysByDifficulty,
  searchSurveysByDuration,
  searchHighPerformingSurveys,
  searchIncentivizedSurveys,
  getSurveySuggestions,
  advancedSurveySearch,
  searchSurveysByPerformance
};
