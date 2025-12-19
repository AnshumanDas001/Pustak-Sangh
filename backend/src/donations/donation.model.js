const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    categories: { type: [String], default: [] },
    coverImage: { type: String },

    // Donation availability
    available: { type: Boolean, default: true },

    // Basic donor contact (MVP, can be replaced by auth later)
    donorName: { type: String, required: true },
    donorContact: { type: String }, // phone/email

    // Location fields
    address: { type: String },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number], // [lng, lat]
        required: true,
        validate: {
          validator: function (v) {
            return Array.isArray(v) && v.length === 2;
          },
          message: 'coordinates must be [lng, lat]',
        },
      },
    },
  },
  { timestamps: true }
);

// 2dsphere index for geo queries
// Note: ensureIndexes runs on startup; Mongo will build index if missing
// $geoNear requires at least one 2dsphere index

donationSchema.index({ location: '2dsphere' });

const Donation = mongoose.model('Donation', donationSchema);
module.exports = Donation;
