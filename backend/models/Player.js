
const mongoose = require("mongoose");

const playerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    country: {
      type: String,
      required: true,
    },
    position: {
      type: String,
      required: true,
    },
    goals: {
      type: String,
      default: "",
    },
    caps: {
      type: String,
      default: "",
    },
    photo: {
      type: String,
      default: "",
    },
    biography: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Player", playerSchema);
