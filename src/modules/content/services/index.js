import ContentCoreService from "./ContentCoreService.js";
import ContentEngagementService from "./ContentEngagementService.js";
import ContentTaxonomyService from "./ContentTaxonomyService.js";
import ContentCommentRepository from "../repository/ContentCommentRepository.js";
import ContentRatingRepository from "../repository/ContentRatingRepository.js";

// Initialize repositories first (they have no dependencies)
const commentRepo = new ContentCommentRepository();
const ratingRepo = new ContentRatingRepository();

// Initialize core services next
const coreService = new ContentCoreService();

// Then services that depend only on coreService
const taxonomyService = new ContentTaxonomyService({ coreService });

// Now initialize engagement service
const engagementService = new ContentEngagementService({
  coreService,
  commentRepository: commentRepo,
  ratingRepository: ratingRepo
});

// Finally, ContentService that depends on everything else
import ContentService from "./ContentService.js";
const contentService = new ContentService({
  coreService,
  taxonomyService,
  engagementService
});

// Export only what's needed by controllers
export default {
  contentService
};

// Optional: export individual services for testing
export {
  coreService,
  engagementService,
  taxonomyService
};