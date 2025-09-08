import { getSearchClient } from "./../../../../clients/search.client.js";
import { formatOutletDTO } from "../api/dtos/outletDTO.js";

const searchClient = getSearchClient();

// Convert outlet entity to search document format using existing DTO
const outletToSearchDocument = (outlet) => {
  const dto = formatOutletDTO(outlet);
  
  return {
    ...dto,
    // Add any additional fields needed for search that aren't in the DTO
    description: outlet.description || '',
    city: outlet.city || '',
    state: outlet.state || '',
    country: outlet.country || '',
    postalCode: outlet.postalCode || '',
    phone: outlet.phone || '',
    email: outlet.email || '',
    website: outlet.website || '',
    type: outlet.type || '',
    category: outlet.category || '',
    tags: outlet.tags || [],
    latitude: outlet.latitude,
    longitude: outlet.longitude,
    location: outlet.location ? {
      lat: outlet.location.coordinates[1],
      lon: outlet.location.coordinates[0]
    } : null,
    openingHours: outlet.openingHours || {},
    isActive: outlet.isActive || true,
    type: 'outlet' // This is for search filtering
  };
};

export const indexOutletInSearch = async (outlet) => {
     try {
        const searchDocument = outletToSearchDocument(outlet);
        await searchClient.indexDocument(
        "biovision_search_index",
           `outlet_${outlet.id}`,
         searchDocument
    );
    return { success: true, outletId: outlet.id };
  } catch (err) {
    console.warn(`⚠️ Failed to index outlet ${outlet.id}:`, err.message);
    return { success: false, error: err.message, outletId: outlet.id };
  }


}


// Remove an outlet from search index
export const removeOutletFromSearch = async (outletId) => {
  try {
    await searchClient.deleteDocument("biovision_search_index", `outlet_${outletId}`);
    return { success: true, outletId };
  } catch (err) {
    console.warn(`⚠️ Failed to remove outlet ${outletId} from search index:`, err.message);
    return { success: false, error: err.message, outletId };
  }
};

// Bulk index outlets
export const bulkIndexOutletsInSearch = async (outlets) => {
  try {
    const documents = outlets.map(outlet => ({
      id: `outlet_${outlet.id}`,
      document: outletToSearchDocument(outlet)
    }));
    
    const result = await searchClient.bulkIndex("biovision_search_index", documents);
    return { success: true, indexed: documents.length, result };
  } catch (error) {
    console.error('Bulk indexing outlets failed:', error);
    return { success: false, error: error.message };
  }
};

export const searchOutletsWithService = async (q, filters = {}, options = {}) => {
  try {
    const searchFilters = { type: 'outlet', ...filters };
    
    const searchResults = await searchClient.search(q, {
      filters: JSON.stringify(searchFilters),
      fields: 'name,description,address,city,state,country,tags',
      sortBy: '_score',
      sortOrder: 'desc',
      ...options
    });
    
    return { success: true, data: searchResults };
  } catch (error) {
    console.warn('Outlet search service failed:', error.message);
    return { success: false, error: error.message };
  }
};

// Search outlets with location filtering
export const searchNearbyOutletsWithService = async (lat, lng, radiusKm, q = '', filters = {}) => {
  try {
    const locationFilter = {
      location: {
        lat: parseFloat(lat),
        lon: parseFloat(lng),
        radius: `${radiusKm}km`
      }
    };
    
    const combinedFilters = { type: 'outlet', ...filters, ...locationFilter };
    
    const searchResults = await searchClient.search(q, {
      filters: JSON.stringify(combinedFilters),
      fields: 'name,description,address,city',
      sortBy: 'location',
      sortOrder: 'asc',
      limit: 50
    });
    
    return { success: true, data: searchResults };
  } catch (error) {
    console.warn('Nearby outlet search service failed:', error.message);
    return { success: false, error: error.message };
  }
};