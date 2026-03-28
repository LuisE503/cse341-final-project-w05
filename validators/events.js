const validateEvent = (event) => {
  if (!event.title || typeof event.title !== 'string' || event.title.trim().length < 2) {
    return { valid: false, message: 'Event title is required and must be at least 2 characters.' };
  }

  if (!event.clubName || typeof event.clubName !== 'string' || event.clubName.trim().length < 2) {
    return { valid: false, message: 'clubName is required and must be at least 2 characters.' };
  }

  if (!event.location || typeof event.location !== 'string' || event.location.trim().length < 2) {
    return { valid: false, message: 'Location is required and must be at least 2 characters.' };
  }

  if (!event.eventDate || typeof event.eventDate !== 'string' || event.eventDate.trim().length < 8) {
    return { valid: false, message: 'eventDate is required in YYYY-MM-DD format.' };
  }

  if (typeof event.capacity !== 'number' || event.capacity <= 0) {
    return { valid: false, message: 'Capacity must be a positive number.' };
  }

  if (typeof event.registrationRequired !== 'boolean') {
    return { valid: false, message: 'registrationRequired must be a boolean.' };
  }

  if (!event.organizerEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(event.organizerEmail)) {
    return { valid: false, message: 'A valid organizerEmail is required.' };
  }

  return { valid: true, message: 'Event is valid.' };
};

module.exports = { validateEvent };
