const Register = require("../models/auth.models");
const createClinicService = async (req) => {
  try {

    const {
      userId,
      clinicName,
      phone,
      yearEstablished,
      location,
      address,
      city,
      state,
      staffName,
      qualification
    } = req.body;

    if (
      !userId ||
      !clinicName ||
      !phone ||
      !yearEstablished ||
      !location ||
      !address ||
      !city ||
      !state
    ) {
      return {
        status: 400,
        message: "All required clinic fields must be provided",
        data: []
      };
    }

    const user = await Register.findById(userId);

    if (!user) {
      return {
        status: 404,
        message: "User not found",
        data: []
      };
    }

    if (user.role !== "clinic") {
      return {
        status: 403,
        message: "User is not a clinic",
        data: []
      };
    }

    const proofDocument = req.file
      ? `uploads/proofs/${req.file.filename}`
      : null;

    const updateData = {
      clinicName,
      phone,
      yearEstablished,
      location,
      address,
      city,
      state,
      staff: [
        {
          name: staffName,
          qualification,
          proofDocument
        }
      ]
    };

    await Register.findByIdAndUpdate(userId, updateData);

    // Fetch again without password
    const clinic = await Register.findById(userId)
      .select("-password -resetOtp -otpExpiry");

    return {
      status: 200,
      message: "Clinic profile created successfully",
      data: clinic
    };

  } catch (error) {

    console.error("Create Clinic Error:", error);

    return {
      status: 500,
      message: "Internal server error",
      data: []
    };
  }
};
const updateClinicService = async (req) => {

  try {

    const { clinicId } = req.body;

    const clinic = await Register.findById(clinicId);

    if (!clinic) {
      return {
        status: 404,
        message: "Clinic not found",
        data: []
      };
    }

    const proofDocument = req.file
      ? `uploads/proofs/${req.file.filename}`
      : null;

    if (req.body.clinicName) clinic.clinicName = req.body.clinicName;
    if (req.body.phone) clinic.phone = req.body.phone;
    if (req.body.location) clinic.location = req.body.location;
    if (req.body.address) clinic.address = req.body.address;
    if (req.body.city) clinic.city = req.body.city;
    if (req.body.state) clinic.state = req.body.state;

    if (clinic.staff.length > 0) {

      if (req.body.staffName)
        clinic.staff[0].name = req.body.staffName;

      if (req.body.qualification)
        clinic.staff[0].qualification = req.body.qualification;

      if (proofDocument)
        clinic.staff[0].proofDocument = proofDocument;

    }

    await clinic.save();

    return {
      status: 200,
      message: "Clinic updated successfully",
      data: clinic
    };

  } catch (error) {

    console.error("Update Clinic Error:", error);

    return {
      status: 500,
      message: "Internal server error",
      data: []
    };
  }
};
const getClinicService = async (req) => {

  try {

    const role = req.user.role;
    const userId = req.user.userId;

    let clinics;

    if (role === "superAdmin") {

      clinics = await Register.find({
        role: "clinic"
      }).lean();

      return {
        status: 200,
        message: "All clinics fetched successfully",
        data: clinics
      };
    }

    if (role === "admin") {

      clinics = await Register.find({
        role: "clinic",
        adminUserId: userId,
        status: 1
      }).lean();

      return {
        status: 200,
        message: "Clinics fetched successfully",
        data: clinics
      };
    }

    if (role === "clinic") {

      clinics = await Register.find({
        _id: userId
      })
      .select("-password -resetOtp -otpExpiry")
      .lean();

      return {
        status: 200,
        message: "Clinic fetched successfully",
        data: clinics
      };
    }

    return {
      status: 403,
      message: "Unauthorized access",
      data: []
    };

  } catch (error) {

    console.error("Get Clinic Error:", error);

    return {
      status: 500,
      message: "Internal server error",
      data: []
    };
  }
};

module.exports = {
  createClinicService,
  updateClinicService,
  getClinicService
};
