const Event = require('../models/Event');

exports.createEvent = async (req, res) => {
  try {
    const { title, description, price, originalPrice, location, packages, addOns, shortDescription } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;

    const event = {
      title,
      description,
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : Number(price),
      location,
      image,
      packages: packages ? JSON.parse(packages) : [],
      addOns: addOns ? JSON.parse(addOns) : [],
      shortDescription,
      createdAt: new Date(),
    };

    const created = await Event.createEvent(event);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getEvents = async (req, res) => {
  try {
    const events = await Event.getEvents();
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getEventById = async (req, res) => {
  try {
    const event = await Event.getEventById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json(event);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateEvent = async (req, res) => {
  try {
    const update = { ...req.body };
    if (req.file) update.image = `/uploads/${req.file.filename}`;
    if (update.packages) update.packages = JSON.parse(update.packages);
    if (update.addOns) update.addOns = JSON.parse(update.addOns);

    const updated = await Event.updateEvent(req.params.id, update);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const result = await Event.deleteEvent(req.params.id);
    if (result.deletedCount === 0) return res.status(404).json({ message: 'Event not found' });
    res.json({ message: 'Event deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addPackageToEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { name, price, description } = req.body;
    const event = await Event.getEventById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const packages = event.packages || [];
    packages.push({ name, price: Number(price), description });
    const updated = await Event.updateEvent(eventId, { packages });
    res.status(201).json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addAddOnToEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { name, price, description } = req.body;
    const event = await Event.getEventById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const addOns = event.addOns || [];
    addOns.push({ name, price: Number(price), description });
    const updated = await Event.updateEvent(eventId, { addOns });
    res.status(201).json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



