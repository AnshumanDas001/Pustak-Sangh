const Donation = require('./donation.model');
const mongoose = require('mongoose');

// Create a donation listing
async function createDonation(req, res) {
  try {
    const {
      title,
      description,
      categories = [],
      coverImage,
      donorName,
      donorContact,
      address,
      lat,
      lng,
    } = req.body;

    if (!title || lat === undefined || lng === undefined || !donorName) {
      return res.status(400).json({ message: 'title, donorName, lat and lng are required' });
    }

    const donation = await Donation.create({
      title,
      description,
      categories,
      coverImage,
      donorName,
      donorContact,
      address,
      location: { type: 'Point', coordinates: [Number(lng), Number(lat)] },
    });

    res.status(201).json(donation);
  } catch (err) {
    console.error('createDonation error', err);
    res.status(500).json({ message: 'Failed to create donation' });
  }
}

// List nearby donations by distance (km)
async function listNearby(req, res) {
  try {
    const { lat, lng, maxDistanceKm = 10 } = req.query;
    if (lat === undefined || lng === undefined) {
      return res.status(400).json({ message: 'lat and lng are required query params' });
    }

    const maxDistanceMeters = Number(maxDistanceKm) * 1000;

    const results = await Donation.aggregate([
      {
        $geoNear: {
          near: { type: 'Point', coordinates: [Number(lng), Number(lat)] },
          distanceField: 'distanceMeters',
          spherical: true,
          maxDistance: maxDistanceMeters,
          query: { available: true },
        },
      },
      { $limit: 100 },
    ]);

    const mapped = results.map((d) => ({
      ...d,
      distanceKm: Math.round((d.distanceMeters / 1000) * 100) / 100,
    }));

    res.json(mapped);
  } catch (err) {
    console.error('listNearby error', err);
    res.status(500).json({ message: 'Failed to fetch nearby donations' });
  }
}

// Get donation by id
async function getDonationById(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid id' });
    }
    const donation = await Donation.findById(id);
    if (!donation) return res.status(404).json({ message: 'Not found' });
    res.json(donation);
  } catch (err) {
    console.error('getDonationById error', err);
    res.status(500).json({ message: 'Failed to fetch donation' });
  }
}

// Update availability (reserve/claimed)
async function updateAvailability(req, res) {
  try {
    const { id } = req.params;
    const { available } = req.body;
    if (available === undefined) {
      return res.status(400).json({ message: 'available is required' });
    }
    const updated = await Donation.findByIdAndUpdate(
      id,
      { available: Boolean(available) },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: 'Not found' });
    res.json(updated);
  } catch (err) {
    console.error('updateAvailability error', err);
    res.status(500).json({ message: 'Failed to update availability' });
  }
}

module.exports = {
  createDonation,
  listNearby,
  getDonationById,
  updateAvailability,
  listRecent,
};

// List recent available donations (no geo), optional limit
async function listRecent(req, res) {
  try {
    const { limit = 12 } = req.query;
    const docs = await Donation.find({ available: true })
      .sort({ createdAt: -1 })
      .limit(Math.max(1, Math.min(Number(limit) || 12, 50)));
    res.json(docs);
  } catch (err) {
    console.error('listRecent error', err);
    res.status(500).json({ message: 'Failed to fetch donations' });
  }
}
