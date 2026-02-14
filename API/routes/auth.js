const express = require("express");
const router = express.Router();
const controller = require("../controllers/authController");
const isAuthenticated = require("../middleware/auth");
const requireAdmin = require("../middleware/admin");

// 🔓 Public routes
router.post("/login", controller.login);
router.post("/register", controller.register);
router.post("/admin/login", controller.adminLogin);
router.post("/admin/register", controller.adminRegister);

// 🔒 Protected routes (authenticated)
router.get("/me", isAuthenticated, controller.getUserDetails);

// 👑 Admin-only routes
router.get("/clients", isAuthenticated, requireAdmin, controller.getAllClients);
router.get("/admins", isAuthenticated, requireAdmin, controller.getAllAdmins);
router.delete("/users/:id", isAuthenticated, requireAdmin, controller.deleteUser);
router.put("/users/:id", isAuthenticated, requireAdmin, controller.updateUser);

module.exports = router;
