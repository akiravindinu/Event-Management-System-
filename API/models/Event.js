const { ObjectId } = require('mongodb');

// This file defines helper functions to interact with the "events" collection
// using the existing connectDB helper (db.js). We keep it minimal because the
// Final/API backend is written in plain CommonJS and uses the connectDB helper.
const connectDB = require('./db');

const createEvent = async (eventData) => {
  const db = await connectDB();
  const result = await db.collection('events').insertOne(eventData);
  return { ...eventData, _id: result.insertedId };
};

const getEvents = async () => {
  const db = await connectDB();
  return await db.collection('events').find().toArray();
};

const getEventById = async (id) => {
  const db = await connectDB();
  return await db.collection('events').findOne({ _id: new ObjectId(id) });
};

const updateEvent = async (id, update) => {
  const db = await connectDB();
  await db.collection('events').updateOne({ _id: new ObjectId(id) }, { $set: update });
  return await getEventById(id);
};

const deleteEvent = async (id) => {
  const db = await connectDB();
  return await db.collection('events').deleteOne({ _id: new ObjectId(id) });
};

module.exports = {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
};
