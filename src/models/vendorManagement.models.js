const mongoose = require("mongoose");

const vendorSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Register",
      required: true
    },

    companyName: {
      type: String,
      required: true
    },

    companyEmail: {
      type: String,
      required: true
    },

    phoneNumber: {
      type: String,
      required: true
    },

    licenseUrl: {
      type: String
    },

    agreementUrl: {
      type: String
    },

    companyAddress: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Vendor", vendorSchema);