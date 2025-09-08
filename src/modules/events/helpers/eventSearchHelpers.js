import { getSearchClient } from "./../../../../clients/search.client.js";

const searchClient = getSearchClient();

// Convert event entity to search document format
const eventToSearchDocument = (event) => {
  return {
    id: event.id,
    title: event.title || '',
    description: event.description || '',
    shortDescription: event.shortDescription || '',
    location: event.location || '',
    venue: event.venue || '',
    address: event.address || '',
    city: event.city || '',
    state: event.state || '',
    country: event.country || '',
    latitude: event.latitude,
    longitude: event.longitude,
    startDate: event.startDate,
    endDate: event.endDate,
    startTime: event.startTime,
    endTime: event.endTime,
    timezone: event.timezone || '',
    status: event.status || 'draft',
    eventType: event.eventType || '',
    categoryId: event.categoryId,
    organizerId: event.organizerId,
    capacity: event.capacity,
    ticketPrice: event.ticketPrice,
    currency: event.currency || 'USD',
    tags: event.tags || [],
    keywords: event.keywords || [],
    isRecurring: event.isRecurring || false,
    recurringPattern: event.recurringPattern || '',
    registrationRequired: event.registrationRequired || false,
    registrationDeadline: event.registrationDeadline,
    isFeatured: event.isFeatured || false,
    isPaid: event.isPaid || false,
    isVirtual: event.isVirtual || false,
    virtualUrl: event.virtualUrl || '',
    createdAt: event.createdAt,
    updatedAt: event.updatedAt,
    type: 'event' // This is for search filtering
  };
};

// Index an event in search
export const indexEventInSearch = async (event) => {
  try {
    const searchDocument = eventToSearchDocument(event);
    await searchClient.indexDocument(
      "biovision_search_index",
      `event_${event.id}`,
      searchDocument
    );
    return { success: true, eventId: event.id };
  } catch (err) {
    console.warn(`⚠️ Failed to index event ${event.id}:`, err.message);
    return { success: false, error: err.message, eventId: event.id };
  }
};

// Remove an event from search index
export const removeEventFromSearch = async (eventId) => {
  try {
    await searchClient.deleteDocument("biovision_search_index", `event_${eventId}`);
    return { success: true, eventId };
  } catch (err) {
    console.warn(`⚠️ Failed to remove event ${eventId} from search index:`, err.message);
    return { success: false, error: err.message, eventId };
  }
};

// Bulk index events
export const bulkIndexEventsInSearch = async (events) => {
  try {
    const documents = events.map(event => ({
      id: `event_${event.id}`,
      document: eventToSearchDocument(event)
    }));
    
    const result = await searchClient.bulkIndex("biovision_search_index", documents);
    return { success: true, indexed: documents.length, result };
  } catch (error) {
    console.error('Bulk indexing events failed:', error);
    return { success: false, error: error.message };
  }
};

// Search events using search service
export const searchEventsWithService = async (q, filters = {}, options = {}) => {
  try {
    const searchFilters = { type: 'event', ...filters };
    
    const searchResults = await searchClient.search(q, {
      filters: JSON.stringify(searchFilters),
      fields: 'title,description,location,venue,city,tags,keywords',
      sortBy: options.sortBy || '_score',
      sortOrder: options.sortOrder || 'desc',
      page: options.page || 1,
      pageSize: options.pageSize || 10,
      ...options
    });
    
    return { success: true, data: searchResults };
  } catch (error) {
    console.warn('Event search service failed:', error.message);
    return { success: false, error: error.message };
  }
};

// Search events by location with geo search
export const searchEventsByLocation = async (lat, lng, radius, q = '', options = {}) => {
  try {
    const filters = { type: 'event' };
    
    const result = await searchClient.geoSearch(
      'biovision_search_index',
      lat,
      lng,
      `${radius}km`,
      q,
      filters
    );
    
    return { success: true, data: result };
  } catch (error) {
    console.warn('Event geo search failed:', error.message);
    return { success: false, error: error.message };
  }
};

// Search events by category
export const searchEventsByCategory = async (categoryId, q = '', options = {}) => {
  return searchEventsWithService(q, { categoryId }, options);
};

// Search upcoming events
export const searchUpcomingEvents = async (q = '', options = {}) => {
  const filters = {
    status: 'published',
    startDate: { gte: new Date().toISOString() }
  };
  return searchEventsWithService(q, filters, { ...options, sortBy: 'startDate', sortOrder: 'asc' });
};

// Search featured events
export const searchFeaturedEvents = async (q = '', options = {}) => {
  return searchEventsWithService(q, { isFeatured: true }, options);
};

// Search free events
export const searchFreeEvents = async (q = '', options = {}) => {
  return searchEventsWithService(q, { isPaid: false }, options);
};

// Search virtual events
export const searchVirtualEvents = async (q = '', options = {}) => {
  return searchEventsWithService(q, { isVirtual: true }, options);
};

// Get event suggestions/autocomplete
export const getEventSuggestions = async (query) => {
  try {
    const result = await searchClient.searchSuggestions(query, 'biovision_search_index', 'title');
    return { success: true, suggestions: result.suggestions || [] };
  } catch (error) {
    console.warn('Event suggestions failed:', error.message);
    return { success: false, error: error.message, suggestions: [] };
  }
};

// Advanced event search with date ranges
export const advancedEventSearch = async (searchParams) => {
  try {
    const {
      query = '',
      startDate,
      endDate,
      location,
      categoryId,
      eventType,
      priceRange,
      isVirtual,
      tags,
      page = 1,
      pageSize = 10
    } = searchParams;

    const filters = { type: 'event' };
    
    if (startDate && endDate) {
      filters.startDate = { gte: startDate, lte: endDate };
    } else if (startDate) {
      filters.startDate = { gte: startDate };
    }
    
    if (location) filters.city = location;
    if (categoryId) filters.categoryId = categoryId;
    if (eventType) filters.eventType = eventType;
    if (isVirtual !== undefined) filters.isVirtual = isVirtual;
    if (tags && tags.length > 0) filters.tags = tags;
    
    if (priceRange) {
      if (priceRange.min !== undefined) {
        filters.ticketPrice = { gte: priceRange.min };
      }
      if (priceRange.max !== undefined) {
        filters.ticketPrice = { ...filters.ticketPrice, lte: priceRange.max };
      }
    }

    return await searchEventsWithService(query, filters, { page, pageSize });
  } catch (error) {
    console.warn('Advanced event search failed:', error.message);
    return { success: false, error: error.message };
  }
};

export default {
  indexEventInSearch,
  removeEventFromSearch,
  bulkIndexEventsInSearch,
  searchEventsWithService,
  searchEventsByLocation,
  searchEventsByCategory,
  searchUpcomingEvents,
  searchFeaturedEvents,
  searchFreeEvents,
  searchVirtualEvents,
  getEventSuggestions,
  advancedEventSearch
};
