const mongoose = require("mongoose");
const Event = require("../models/Event");
const Registration = require("../models/Registration");

// POST /api/registrations
const createRegistration = async (req, res) => {
  try {
    const { studentName, rollNumber, email, department, eventId } = req.body || {};

    // 1. all fields mandatory
    if (!studentName || !rollNumber || !email || !department || !eventId) {
      return res.status(400).json({ message: "All fields are mandatory" });
    }

    // 2. selected event must exist
    if (!mongoose.isValidObjectId(eventId)) {
      return res.status(400).json({ message: "Invalid event id" });
    }
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: "Event not found" });

    // 3. no duplicate registration
    const already = await Registration.findOne({
      eventId,
      rollNumber: String(rollNumber).trim().toUpperCase(),
    });
    if (already) {
      return res.status(409).json({ message: "Student already registered for this event" });
    }

    // extra (not asked in the paper): respect the seat limit
    const count = await Registration.countDocuments({ eventId });
    if (count >= event.maxParticipants) {
      return res.status(400).json({ message: "Event is full" });
    }

    const registration = await Registration.create({
      studentName, rollNumber, email, department, eventId,
    });
    res.status(201).json(registration);
  } catch (error) {
    // 11000 = unique index violation (two requests at the same moment)
    if (error.code === 11000) {
      return res.status(409).json({ message: "Student already registered for this event" });
    }
    const status = error.name === "ValidationError" ? 400 : 500;
    res.status(status).json({ message: error.message });
  }
};

// GET /api/registrations
const getRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find()
      .populate("eventId", "title category venue eventDate")
      .sort({ createdAt: -1 });
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createRegistration, getRegistrations };
