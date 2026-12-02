const mongoose = require("mongoose");
const currentYear = new Date().getFullYear();

// Model
const recordSchema = mongoose.Schema({
  artist: {
    type: String,
    required: [true, "Artist is required"],
  },
  title: {
    type: String,
    required: [true, "Title is required"],
  },
  label: {
    type: String,
    required: [true, "Label is required"],
  },
  speed: {
    type: String,
    required: [true, "Speed is required"],
  },
  size: Number,
  multiDisc: Boolean,
  releaseYear: {
    type: Number,
    required: [true, "Release year is required"],
    min: [1900, "Årtalet måste vara efter 1900."],
    max: [currentYear, "Publiceringsåret kan inte ligga i framtiden."],
  },
  genres: [String],
});

const Record = mongoose.model("Record", recordSchema);

module.exports = Record;
