// routes/event.js
const express = require("express");
const controller = require("../controllers/eventController");
const isAuthenticated = require("../middleware/auth");
const requireAdmin = require("../middleware/admin");

/**
 * Event routes factory
 * @param {import('multer').Multer} upload - Multer instance for handling file uploads
 */
module.exports = (upload) => {
  const router = express.Router();

  // ======================
  // 👑 Admin-only routes
  // ======================

  // Create event with image upload
  router.post(
    "/",
    isAuthenticated,
    requireAdmin,
    upload.single("image"), // field name should be 'image'
    controller.createEvent
  );

  // Update event with optional image upload
  router.put(
    "/:id",
    isAuthenticated,
    requireAdmin,
    upload.single("image"),
    controller.updateEvent
  );

  // Delete event
  router.delete("/:id", isAuthenticated, requireAdmin, controller.deleteEvent);

  // Add package to event
  router.post(
    "/:eventId/packages",
    isAuthenticated,
    requireAdmin,
    controller.addPackageToEvent
  );

  // Add add-on to event
  router.post(
    "/:eventId/addons",
    isAuthenticated,
    requireAdmin,
    controller.addAddOnToEvent
  );

  // ======================
  // 🔓 Public routes
  // ======================

  // Get all events
  router.get("/", controller.getEvents);

  // Get single event by ID
  router.get("/:id", controller.getEventById);

  return router;
};
