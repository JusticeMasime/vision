const { NewsletterDto, NewsletterSubscriberDto, NewsletterCampaignDto } = require('../api/dtos/newsletter.dto');

class NewsletterAdapter {
  static toDto(newsletter) {
    return new NewsletterDto(newsletter);
  }

  static toDtoList(newsletters) {
    return newsletters.map(newsletter => new NewsletterDto(newsletter));
  }

  static subscriberToDto(subscriber) {
    return new NewsletterSubscriberDto(subscriber);
  }

  static subscribersToDtoList(subscribers) {
    return subscribers.map(subscriber => new NewsletterSubscriberDto(subscriber));
  }

  static campaignToDto(campaign) {
    return new NewsletterCampaignDto(campaign);
  }

  static campaignsToDtoList(campaigns) {
    return campaigns.map(campaign => new NewsletterCampaignDto(campaign));
  }

  static fromCreateRequest(requestData) {
    return {
      title: requestData.title,
      subject: requestData.subject,
      content: requestData.content,
      status: requestData.status || 'draft',
      scheduled_at: requestData.scheduled_at,
      template_id: requestData.template_id,
      sender_name: requestData.sender_name,
      sender_email: requestData.sender_email,
      reply_to: requestData.reply_to,
      tracking_enabled: requestData.tracking_enabled !== undefined ? requestData.tracking_enabled : true
    };
  }

  static fromUpdateRequest(requestData) {
    const updateData = {};
    
    if (requestData.title !== undefined) updateData.title = requestData.title;
    if (requestData.subject !== undefined) updateData.subject = requestData.subject;
    if (requestData.content !== undefined) updateData.content = requestData.content;
    if (requestData.status !== undefined) updateData.status = requestData.status;
    if (requestData.scheduled_at !== undefined) updateData.scheduled_at = requestData.scheduled_at;
    if (requestData.template_id !== undefined) updateData.template_id = requestData.template_id;
    if (requestData.sender_name !== undefined) updateData.sender_name = requestData.sender_name;
    if (requestData.sender_email !== undefined) updateData.sender_email = requestData.sender_email;
    if (requestData.reply_to !== undefined) updateData.reply_to = requestData.reply_to;
    if (requestData.tracking_enabled !== undefined) updateData.tracking_enabled = requestData.tracking_enabled;

    return updateData;
  }

  static fromSubscribeRequest(requestData) {
    return {
      email: requestData.email,
      first_name: requestData.first_name,
      last_name: requestData.last_name,
      subscription_source: requestData.subscription_source || 'api',
      preferences: requestData.preferences || {},
      tags: requestData.tags || []
    };
  }

  static fromCampaignCreateRequest(requestData) {
    return {
      newsletter_id: requestData.newsletter_id,
      name: requestData.name
    };
  }
}

module.exports = NewsletterAdapter;
