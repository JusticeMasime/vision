import { describe, it, before, after } from 'mocha';
import { expect } from 'chai';
import request from 'supertest';
import app from '../../../../../app.js'; // Adjust path as needed

// Sample test data
const sampleEvent = {
  event: {
    title: 'Test Event',
    slug: 'test-event',
    description: 'This is a test event',
    event_type: 'conference',
    start_datetime: '2024-12-01T10:00:00.000Z',
    end_datetime: '2024-12-01T18:00:00.000Z',
    location_type: 'physical',
    status: 'published'
  },
  categories: [], // Will be populated if categories exist
  resources: [{
    title: 'Test Resource',
    resource_type: 'pdf',
    url: 'https://example.com/test.pdf'
  }]
};

const sampleCategory = {
  name: 'Test Category',
  description: 'Test category description'
};

describe('Events Module CRUD Operations', () => {
  let authToken = 'Bearer test-token'; // Replace with actual auth token
  let createdEventId;
  let createdCategoryId;

  describe('Event Categories CRUD', () => {
    it('should create a new event category', (done) => {
      request(app)
        .post('/api/v1/event-categories')
        .set('Authorization', authToken)
        .send(sampleCategory)
        .expect(201)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.true;
          expect(res.body.data).to.have.property('id');
          expect(res.body.data.name).to.equal(sampleCategory.name);
          createdCategoryId = res.body.data.id;
          done();
        });
    });

    it('should get all event categories', (done) => {
      request(app)
        .get('/api/v1/event-categories')
        .set('Authorization', authToken)
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.true;
          expect(res.body.data).to.be.an('array');
          done();
        });
    });

    it('should get event category by id', (done) => {
      request(app)
        .get(`/api/v1/event-categories/${createdCategoryId}`)
        .set('Authorization', authToken)
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.true;
          expect(res.body.data.id).to.equal(createdCategoryId);
          done();
        });
    });

    it('should update event category', (done) => {
      const updatedCategory = {
        name: 'Updated Test Category',
        description: 'Updated description'
      };

      request(app)
        .put(`/api/v1/event-categories/${createdCategoryId}`)
        .set('Authorization', authToken)
        .send(updatedCategory)
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.true;
          expect(res.body.data.name).to.equal(updatedCategory.name);
          done();
        });
    });
  });

  describe('Events CRUD', () => {
    it('should create a new event', (done) => {
      request(app)
        .post('/api/v1/events')
        .set('Authorization', authToken)
        .send(sampleEvent)
        .expect(201)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.true;
          expect(res.body.data).to.have.property('id');
          expect(res.body.data.title).to.equal(sampleEvent.event.title);
          createdEventId = res.body.data.id;
          done();
        });
    });

    it('should get all events', (done) => {
      request(app)
        .get('/api/v1/events')
        .set('Authorization', authToken)
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.true;
          expect(res.body.data).to.be.an('array');
          expect(res.body.pagination).to.exist;
          done();
        });
    });

    it('should get event by id', (done) => {
      request(app)
        .get(`/api/v1/events/${createdEventId}`)
        .set('Authorization', authToken)
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.true;
          expect(res.body.data.id).to.equal(createdEventId);
          done();
        });
    });

    it('should update event', (done) => {
      const updatedEvent = {
        event: {
          title: 'Updated Test Event',
          description: 'Updated description'
        }
      };

      request(app)
        .put(`/api/v1/events/${createdEventId}`)
        .set('Authorization', authToken)
        .send(updatedEvent)
        .expect(200)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.true;
          expect(res.body.data.title).to.equal(updatedEvent.event.title);
          done();
        });
    });

    it('should add resource to event', (done) => {
      const newResource = {
        title: 'Additional Resource',
        resource_type: 'video',
        url: 'https://example.com/video.mp4'
      };

      request(app)
        .post(`/api/v1/events/${createdEventId}/resources`)
        .set('Authorization', authToken)
        .send(newResource)
        .expect(201)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.success).to.be.true;
          expect(res.body.data.title).to.equal(newResource.title);
          done();
        });
    });
  });

  // Cleanup - Delete created test data
  after((done) => {
    if (createdEventId) {
      request(app)
        .delete(`/api/v1/events/${createdEventId}`)
        .set('Authorization', authToken)
        .expect(204)
        .end((err) => {
          if (err) console.error('Failed to cleanup event:', err);
          
          // Delete category after event cleanup
          if (createdCategoryId) {
            request(app)
              .delete(`/api/v1/event-categories/${createdCategoryId}`)
              .set('Authorization', authToken)
              .expect(204)
              .end((err) => {
                if (err) console.error('Failed to cleanup category:', err);
                done();
              });
          } else {
            done();
          }
        });
    } else {
      done();
    }
  });
});
