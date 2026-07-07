const mongoose = require('mongoose');

const GateSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true }, // e.g. "A"
    name: { type: String, required: true },                 // e.g. "North Plaza"
    venue: { type: String, required: true, default: 'MetLife Stadium' },
    x: { type: Number, required: true },                     // position on the SVG bowl (0-640)
    y: { type: Number, required: true },
    density: { type: Number, required: true, min: 0, max: 100, default: 20 }, // % of comfortable capacity
    waitTimeMinutes: { type: Number, required: true, min: 0, default: 2 },
    accessible: { type: Boolean, default: false },
    transit: { type: String, default: '' }, // nearest transit / parking note
  },
  { timestamps: true }
);

// Derived status, kept in one place so the API and the assistant never disagree.
GateSchema.methods.status = function status() {
  if (this.density < 35) return 'flowing';
  if (this.density < 70) return 'building';
  return 'congested';
};

GateSchema.methods.toPublicJSON = function toPublicJSON() {
  return {
    id: this._id,
    code: this.code,
    name: this.name,
    venue: this.venue,
    x: this.x,
    y: this.y,
    density: Math.round(this.density),
    waitTimeMinutes: Math.round(this.waitTimeMinutes),
    accessible: this.accessible,
    transit: this.transit,
    status: this.status(),
  };
};

module.exports = mongoose.model('Gate', GateSchema);
