const validateClub = (club) => {
  if (!club.name || typeof club.name !== 'string' || club.name.trim().length < 2) {
    return { valid: false, message: 'Club name is required and must be at least 2 characters.' };
  }

  if (!club.category || typeof club.category !== 'string' || club.category.trim().length < 2) {
    return { valid: false, message: 'Category is required and must be at least 2 characters.' };
  }

  if (!club.description || typeof club.description !== 'string' || club.description.trim().length < 5) {
    return { valid: false, message: 'Description is required and must be at least 5 characters.' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!club.contactEmail || !emailRegex.test(club.contactEmail)) {
    return { valid: false, message: 'A valid contact email is required.' };
  }

  if (typeof club.isActive !== 'boolean') {
    return { valid: false, message: 'isActive must be a boolean.' };
  }

  if (!club.meetingLocation || typeof club.meetingLocation !== 'string' || club.meetingLocation.trim().length < 2) {
    return { valid: false, message: 'Meeting location is required and must be at least 2 characters.' };
  }

  if (typeof club.memberCount !== 'number' || club.memberCount < 0) {
    return { valid: false, message: 'memberCount must be a non-negative number.' };
  }

  return { valid: true, message: 'Club is valid.' };
};

module.exports = { validateClub };
