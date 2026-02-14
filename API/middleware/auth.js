const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

/**
 * Auth middleware that verifies a valid JWT.
 * Adds `req.user` with decoded token payload on success.
 */
module.exports = function isAuthenticated(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            success: false,
            message: "🔒 No token provided. Please log in to continue.",
        });
    }

    const token = authHeader.split(" ")[1]; // Expecting 'Bearer <token>'

    try {
        const decoded = jwt.verify(token, JWT_SECRET);

        // Ensure id exists for admin
        if (!decoded.id && decoded.isAdmin) {
            decoded.id = "000000000000000000000000"; // placeholder ObjectId for admin
        }

        req.user = decoded;
        console.log(`✅ Authenticated user: ${decoded.email || decoded.id}`);
        next();
    } catch (err) {
        console.error("❌ Invalid or expired token:", err.message);
        res.status(401).json({
            success: false,
            message: "⚠️ Invalid or expired token. Please log in again.",
        });
    }
};
