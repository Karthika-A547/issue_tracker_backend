const mongoose = require("mongoose");

const issueSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    type: { type: String, required: true },
    priority: { type: String, required: true },

    complainantName: { type: String, required: true },
    hostelBlock: { type: String, required: true },
    roomNumber: { type: String, required: true },

    image: { type: String }, // optional

    status: { type: String, default: "Pending" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Issue", issueSchema);
