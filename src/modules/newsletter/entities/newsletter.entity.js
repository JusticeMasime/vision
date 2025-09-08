/**
 * Newsletter Entity
 * Represents newsletter data structure for persistence layer (aligned to specification)
 */
class NewsletterEntity {
    constructor({
        id,
        subject,
        body,
        status,
        createdAt,
        updatedAt
    }) {
        this.id = id;
        this.subject = subject;
        this.body = body;
        this.status = status;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    /**
     * Convert to plain object for database operations
     */
    toPlainObject() {
        return {
            id: this.id,
            subject: this.subject,
            body: this.body,
            status: this.status,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt
        };
    }

    /**
     * Create from database row
     */
    static fromDatabaseRow(row) {
        return new NewsletterEntity({
            id: row.id,
            subject: row.subject,
            body: row.body,
            status: row.status,
            createdAt: row.created_at,
            updatedAt: row.updated_at
        });
    }
}

/**
 * Newsletter Subscriber Entity
 * Represents subscriber data structure for persistence layer (aligned to specification)
 */
class NewsletterSubscriberEntity {
    constructor({
        id,
        newsletterId,
        email,
        subscribedAt,
        createdAt,
        updatedAt
    }) {
        this.id = id;
        this.newsletterId = newsletterId;
        this.email = email;
        this.subscribedAt = subscribedAt;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    /**
     * Convert to plain object for database operations
     */
    toPlainObject() {
        return {
            id: this.id,
            newsletter_id: this.newsletterId,
            email: this.email,
            subscribed_at: this.subscribedAt,
            created_at: this.createdAt,
            updated_at: this.updatedAt
        };
    }

    /**
     * Create from database row
     */
    static fromDatabaseRow(row) {
        return new NewsletterSubscriberEntity({
            id: row.id,
            newsletterId: row.newsletter_id,
            email: row.email,
            subscribedAt: row.subscribed_at,
            createdAt: row.created_at,
            updatedAt: row.updated_at
        });
    }
}

/**
 * Newsletter Log Entity
 * Represents newsletter log data structure for persistence layer (aligned to specification)
 */
class NewsletterLogEntity {
    constructor({
        id,
        newsletterId,
        eventType,
        status,
        createdAt
    }) {
        this.id = id;
        this.newsletterId = newsletterId;
        this.eventType = eventType;
        this.status = status;
        this.createdAt = createdAt;
    }

    /**
     * Convert to plain object for database operations
     */
    toPlainObject() {
        return {
            id: this.id,
            newsletter_id: this.newsletterId,
            event_type: this.eventType,
            status: this.status,
            created_at: this.createdAt
        };
    }

    /**
     * Create from database row
     */
    static fromDatabaseRow(row) {
        return new NewsletterLogEntity({
            id: row.id,
            newsletterId: row.newsletter_id,
            eventType: row.event_type,
            status: row.status,
            createdAt: row.created_at
        });
    }
}

module.exports = {
  NewsletterEntity,
  NewsletterSubscriberEntity,
  NewsletterLogEntity
};
