const express = require('express');
const path = require('path');
const multer = require('multer');
const { createDonation, listNearby, getDonationById, updateAvailability, listRecent } = require('./donation.controller');

const router = express.Router();

// Create a donation listing
router.post('/', createDonation);

// Nearby donations by lat,lng and optional maxDistanceKm
router.get('/nearby', listNearby);

// Recent available donations
router.get('/recent', listRecent);

// Image upload for coverImage
const uploadsDir = path.join(__dirname, '..', '..', 'uploads');
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const safeName = file.originalname.replace(/[^a-zA-Z0-9\.\-]/g, '_');
    cb(null, unique + '-' + safeName);
  }
});
const upload = multer({ storage });

router.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  // Client can prefix with server base URL
  return res.status(201).json({ path: `/uploads/${req.file.filename}` });
});

// Get donation by id
router.get('/:id', getDonationById);

// Update availability
router.patch('/:id/availability', updateAvailability);

module.exports = router;
