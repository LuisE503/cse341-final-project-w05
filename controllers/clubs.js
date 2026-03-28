const { ObjectId } = require('mongodb');
const mongodb = require('../db/connect');
const { validateClub } = require('../validators/clubs');

const clubsCollection = () =>
  mongodb.getDb().db(mongodb.getDatabaseName()).collection('clubs');

const getAll = async (req, res) => {
  try {
    const result = await clubsCollection().find();
    const clubs = await result.toArray();
    return res.status(200).json(clubs);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const getSingle = async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid club ID.' });
    }

    const id = new ObjectId(req.params.id);
    const result = await clubsCollection().findOne({ _id: id });

    if (!result) {
      return res.status(404).json({ message: 'Club not found.' });
    }

    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const createClub = async (req, res) => {
  try {
    const validation = validateClub(req.body);
    if (!validation.valid) {
      return res.status(400).json({ message: validation.message });
    }

    const response = await clubsCollection().insertOne(req.body);
    return res.status(201).json({ id: response.insertedId });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const updateClub = async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid club ID.' });
    }

    const validation = validateClub(req.body);
    if (!validation.valid) {
      return res.status(400).json({ message: validation.message });
    }

    const id = new ObjectId(req.params.id);
    const response = await clubsCollection().replaceOne({ _id: id }, req.body);

    if (response.matchedCount === 0) {
      return res.status(404).json({ message: 'Club not found.' });
    }

    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const deleteClub = async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid club ID.' });
    }

    const id = new ObjectId(req.params.id);
    const response = await clubsCollection().deleteOne({ _id: id });

    if (response.deletedCount === 0) {
      return res.status(404).json({ message: 'Club not found.' });
    }

    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAll,
  getSingle,
  createClub,
  updateClub,
  deleteClub
};
