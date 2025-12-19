const express = require("express");
const app = express();
const cors = require("cors");

const mongoose = require("mongoose");
const fs = require('fs');
const path = require('path');
const port = process.env.PORT || 5000;
require('dotenv').config()

// middleware
app.use(express.json());
// Dynamic CORS allowlist via env var ALLOWED_ORIGINS (comma-separated)
const allowlist = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map(o => o.trim())
  .filter(Boolean);
app.use(cors({
  origin: function (origin, callback) {
    // allow requests with no origin (like curl or same-origin)
    if (!origin) return callback(null, true);
    if (allowlist.includes(origin)) return callback(null, true);
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true
}));

// static files for uploaded images
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
app.use('/uploads', express.static(uploadsDir));

// routes
const donationRoutes = require('./src/donations/donation.route');

app.use("/api/donations", donationRoutes)

async function main() {
  await mongoose.connect(process.env.DB_URL);
  app.use("/", (req, res) => {
    res.send("Book Donation Server is running!");
  });
}

main().then(() => console.log("Mongodb connect successfully!")).catch(err => console.log(err));

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
