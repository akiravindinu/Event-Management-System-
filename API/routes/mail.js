const express = require("express");
const router = express.Router();
const mailController = require("../controllers/mailController");
const isAuthenticated = require("../middleware/auth");

// 🔓 Public: contact form or general messages
router.post("/", mailController.sendMail);

// 👑 Optional: authenticated users can trigger mail actions
// router.post("/notify", isAuthenticated, mailController.sendNotificationMail);

module.exports = router;
