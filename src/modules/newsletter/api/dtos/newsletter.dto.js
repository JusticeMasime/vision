/**
 * Newsletter DTOs
 * Data Transfer Objects for newsletter module API responses (aligned to specification)
 */

/**
 * Newsletter Response DTO
 */
class NewsletterResponseDTO {
    constructor(newsletter) {
        this.id = newsletter.id;
        this.subject = newsletter.subject;
        this.body = newsletter.body;
        this.status = newsletter.status;
        this.createdAt = newsletter.createdAt;
        this.updatedAt = newsletter.updatedAt;
    }
}

/**
 * Newsletter Subscriber Response DTO
 */
class NewsletterSubscriberResponseDTO {
    constructor(subscriber) {
        this.id = subscriber.id;
        this.newsletterId = subscriber.newsletterId;
        this.email = subscriber.email;
        this.subscribedAt = subscriber.subscribedAt;
        this.createdAt = subscriber.createdAt;
        this.updatedAt = subscriber.updatedAt;
    }
}

/**
 * Newsletter Log Response DTO
 */
class NewsletterLogResponseDTO {
    constructor(log) {
        this.id = log.id;
        this.newsletterId = log.newsletterId;
        this.eventType = log.eventType;
        this.status = log.status;
        this.createdAt = log.createdAt;
    }
}

module.exports = {
    NewsletterResponseDTO,
    NewsletterSubscriberResponseDTO,
    NewsletterLogResponseDTO
};
