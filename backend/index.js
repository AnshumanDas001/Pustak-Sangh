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
app.use(cors({
    origin: [
      'http://localhost:5173',
      'http://localhost:5175',
      'http://localhost:5177',
      'http://localhost:5178',
      'https://book-app-frontend-tau.vercel.app'
    ],
    credentials: true
}))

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
