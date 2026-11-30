const mongoose = require("mongoose");

// Model
const recordSchema = mongoose.Schema({
  artist: String,
  title: String,
  label: String,
  speed: String,
  size: Number,
  multiDisc: Boolean,
  releaseYear: Number,
  genres: [String],
});

const Record = mongoose.model("Record", recordSchema);

module.exports = Record;
