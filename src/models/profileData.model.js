const mongoose = require("mongoose");

const staffSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      required: true
    },
    qualification: {
      type: String,
      trim: true,
      required: true
    },
    proofDocument: {
      type: String,
      default: null
    }
  },
  { _id: false }
);

const clinicSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Register", // better reference
      required: true,
      unique: true
    },

    // ✅ Admin who manages this clinic
    adminUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Register",
      default: null
    },

    // ✅ status for approval
    status: {
      type: Number,
      default: 0 // 0 = pending, 1 = active
    },

    clinicName: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true
    },

    phone: {
      type: String,
      required: true,
      trim: true
    },

    yearEstablished: {
      type: Number,
      required: true
    },

    location: {
      type: String,
      trim: true,
      required: true
    },

    address: {
      type: String,
      trim: true,
      required: true
    },

    city: {
      type: String,
      trim: true,
      required: true
    },

    state: {
      type: String,
      trim: true,
      required: true
    },

    staff: [staffSchema],

    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Clinic", clinicSchema);