// server.js
const express = require("express");
const session = require("express-session");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
const swaggerUi = require("swagger-ui-express");
const swaggerFile = require("./swagger-output.json");

const authRoutes = require("./routes/auth");
const bookingRoutes = require("./routes/booking");
const mailRoutes = require("./routes/mail");
const eventRoutesFactory = require("./routes/event");

const multer = require("multer");

// ======================
// Multer Configuration
// ======================
const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, path.join(__dirname, "uploads"));
    },
filename: (req, file, cb) => {
  const name = file.originalname.replace(/\s+/g, "_");
  const timestamp = Date.now();
  cb(null, `${timestamp}-${name}`);
},
  }),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const mimetype = allowedTypes.test(file.mimetype);
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error("Only image files are allowed (jpeg, jpg, png, gif)"));
  },
});

const app = express();
const PORT = 3000;

// ======================
// Middleware
// ======================
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(
  session({
    secret: "eventease_secret",
    resave: false,
    saveUninitialized: false,
  })
);

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ======================
// API Routes
// ======================
app.use("/api/auth", authRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/mail", mailRoutes);

// Event routes (pass the configured multer instance)
app.use("/api/events", eventRoutesFactory(upload));

// ======================
// Swagger UI
// ======================
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerFile));

// ======================
// Main Entry
// ======================
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// ======================
// Global Error Handling for Multer
// ======================
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ success: false, message: err.message });
  }
  if (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
  next();
});

// ======================
// Start Server
// ======================
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log(`📚 Swagger UI: http://localhost:${PORT}/api-docs`);
});
