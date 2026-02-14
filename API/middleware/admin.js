// middleware/admin.js

/**
 * Middleware to restrict access to admin users only.
 * Requires `req.user.isAdmin` (set after JWT auth).
 */
module.exports = function requireAdmin(req, res, next) {
    if (req.user && req.user.isAdmin) {
        console.log(`👑 Admin access granted: ${req.user.email || req.user.id}`);
        return next();
    }

    console.warn(`🚫 Admin access denied at ${req.method} ${req.originalUrl}`);
    res.status(403).json({
        success: false,
        message: "🛑 Admin privileges required to access this route.",
    });
};
