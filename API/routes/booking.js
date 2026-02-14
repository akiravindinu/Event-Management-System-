const express = require("express");
const router = express.Router();
const controller = require("../controllers/bookingController");
const isAuthenticated = require("../middleware/auth");
const requireAdmin = require("../middleware/admin");

// 🔒 User routes
router.post("/", isAuthenticated, controller.createBooking);
router.get("/user/:id", isAuthenticated, controller.getUserBookings);

// 👑 Admin routes
router.get("/", isAuthenticated, requireAdmin, controller.getAllBookings);
router.put("/:id", isAuthenticated, requireAdmin, controller.updateBooking);
router.patch("/:id/status", isAuthenticated, requireAdmin, controller.updateBookingStatus);
router.delete("/:id", isAuthenticated, requireAdmin, controller.deleteBooking);

module.exports = router;
