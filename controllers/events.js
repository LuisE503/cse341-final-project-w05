const { ObjectId } = require('mongodb');
const mongodb = require('../db/connect');
const { validateEvent } = require('../validators/events');

const eventsCollection = () =>
  mongodb.getDb().db(mongodb.getDatabaseName()).collection('events');

const getAll = async (req, res) => {
  try {
    const result = await eventsCollection().find();
    const events = await result.toArray();
    return res.status(200).json(events);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const getSingle = async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid event ID.' });
    }

    const id = new ObjectId(req.params.id);
    const result = await eventsCollection().findOne({ _id: id });

    if (!result) {
      return res.status(404).json({ message: 'Event not found.' });
    }

    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const createEvent = async (req, res) => {
  try {
    const validation = validateEvent(req.body);
    if (!validation.valid) {
      return res.status(400).json({ message: validation.message });
    }

    const response = await eventsCollection().insertOne(req.body);
    return res.status(201).json({ id: response.insertedId });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const updateEvent = async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid event ID.' });
    }

    const validation = validateEvent(req.body);
    if (!validation.valid) {
      return res.status(400).json({ message: validation.message });
    }

    const id = new ObjectId(req.params.id);
    const response = await eventsCollection().replaceOne({ _id: id }, req.body);

    if (response.matchedCount === 0) {
      return res.status(404).json({ message: 'Event not found.' });
    }

    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const deleteEvent = async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid event ID.' });
    }

    const id = new ObjectId(req.params.id);
    const response = await eventsCollection().deleteOne({ _id: id });

    if (response.deletedCount === 0) {
      return res.status(404).json({ message: 'Event not found.' });
    }

    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAll,
  getSingle,
  createEvent,
  updateEvent,
  deleteEvent
};
