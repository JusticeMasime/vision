// dtos/EventDTO.js
export const EventDTO = {
  title: '',                // string, required
  description: '',          // string, optional
  event_type: '',           // 'online' | 'offline', required
  start_datetime: '',       // ISO date string, required
  end_datetime: '',         // ISO date string, required
  location_name: '',        // required if event_type = offline
  location_address: '',     // required if event_type = offline
  latitude: null,           // optional number (-90 to 90)
  longitude: null,          // optional number (-180 to 180)
  is_recurring: false,      // boolean, optional
  recurrence_rule: '',      // string, optional
  max_attendees: null,      // integer, optional
  registration_url: '',     // string URI, optional
  language_code: 'en'       // 2-letter code, default 'en'
};
