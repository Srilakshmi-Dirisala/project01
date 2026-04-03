const mongoose = require("mongoose");

const wasteLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Register",
      required: true
    },

    wasteCategory: {
      type: String,
      enum: [
        "Infectious Waste",
        "Contaminated Plastic",
        "Sharps",
        "Glass Waste"
      ],
      required: true
    },

    quantity: {
      type: Number,
      required: true
    },

    department: {
      type: String,
      required: true
    },

    wasteCollectionAgency: {
      type: String,
      required: true
    },

    vendorCollected: {
      type: String,
      enum: ["pending", "pickedup"],
      default: "pending"
    },

    dateOfGeneration: {
      type: Date,
      required: true
    },
      qrCodeText: {
      type: String,
      unique: true
    },

    qrCodeUrl: {
      type: String
    }

  },

  { timestamps: true }
);

module.exports = mongoose.model("WasteLog", wasteLogSchema);