const mongoose = require("mongoose");
const currentYear = new Date().getFullYear();

// Model
const recordSchema = mongoose.Schema({
  artist: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  label: String,
  speed: String,
  size: Number,
  multiDisc: Boolean,
  releaseYear: {
    type: Number,
    min: [1900, "Årtalet måste vara efter 1900."],
    max: [currentYear, "Publiceringsåret kan inte ligga i framtiden."],
  },
  genres: [String],
});

const Record = mongoose.model("Record", recordSchema);

module.exports = Record;
