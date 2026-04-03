const mongoose = require("mongoose");

const staffSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true
    },
    qualification: {
      type: String,
      trim: true
    },
    proofDocument: {
      type: String,
      default: null
    }
  },
  { _id: false }
);

const registerSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },

  password: {
    type: String,
    required: true
  },

  role: {
    type: String,
    enum: ["admin", "superAdmin", "clinic", "hospital"],
    default: "clinic"
  },

  // clinic approval
  status: {
    type: Number,
    default: 0
  },

  adminUserId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Register",
    default: null
  },

  clinicName: {
    type: String,
    trim: true
  },

  phone: {
    type: String,
    trim: true
  },

  yearEstablished: {
    type: Number
  },

  location: {
    type: String
  },

  address: {
    type: String
  },

  city: {
    type: String
  },

  state: {
    type: String
  },

  staff: [staffSchema],

  resetOtp: {
    type: Number,
    default: null
  },

  otpExpiry: {
    type: Date,
    default: null
  },

  noOfStaff: {
    type: Number,
    unique: true
  },

  branchCode: {
    type: String,
    default: null
  }

}, { timestamps: true });

module.exports = mongoose.model("Register", registerSchema);