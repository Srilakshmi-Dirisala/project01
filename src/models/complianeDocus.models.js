const mongoose = require("mongoose");

const complianceDocumentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    documentCategory: {
      type: String,
      required: true,
      trim: true
    },

    documentUrl: {
      type: String,
      required: true
    },

    ipAddress: {
      type: String,
      default: null
    },

    uploadDate: {
      type: Date,
      default: Date.now
    },

    expiryDate: {
      type: Date,
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "ComplianceDocument",
  complianceDocumentSchema
);
