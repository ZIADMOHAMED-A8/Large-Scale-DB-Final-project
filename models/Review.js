const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {},
  { strict: false }
);

module.exports = mongoose.model(
  "Review",
  reviewSchema,
  "reviews"
);