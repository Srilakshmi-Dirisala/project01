const Clinic = require("../models/profileData.model");

const createClinicService = async (req) => {
  try {
    const {
      userId,
      clinicName,
      email,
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
      !email ||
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

    const existingClinic = await Clinic.findOne({ email });
    if (existingClinic) {
      return {
        status: 409,
        message: "Clinic already registered with this email",
        data: []
      };
    }

    const proofDocument = req.file
      ? `uploads/proofs/${req.file.filename}`
      : null;

    const clinic = await Clinic.create({
      userId,
      clinicName,
      email,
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
    });

    return {
      status: 201,
      message: "Clinic registered successfully",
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

    const clinic = await Clinic.findById(clinicId);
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
      if (req.body.staffName) clinic.staff[0].name = req.body.staffName;
      if (req.body.qualification) clinic.staff[0].qualification = req.body.qualification;
      if (proofDocument) clinic.staff[0].proofDocument = proofDocument;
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

    let clinics;
    const role = req.user.role;
    const userId = req.user.userId;

    console.log("req.user.role", role);
    console.log("req.user.userId", userId);

    // ✅ Super Admin → All clinics
    if (role === "superAdmin") {
      clinics = await Clinic.find().lean();

      return {
        status: 200,
        message: "All clinics fetched successfully",
        data: clinics
      };
    }

    // ✅ Admin → clinics assigned to them
    if (role === "admin") {
      clinics = await Clinic.find({
        adminUserId: userId,
        status: 1
      }).lean();

      if (!clinics || clinics.length === 0) {
        return {
          status: 404,
          message: "No clinics found for this admin",
          data: []
        };
      }

      return {
        status: 200,
        message: "Clinics fetched successfully",
        data: clinics
      };
    }

    // ✅ Clinic → their own clinic
    if (role === "clinic") {
      clinics = await Clinic.find({ userId: userId }).lean();

      if (!clinics || clinics.length === 0) {
        return {
          status: 404,
          message: "No clinic found for this user",
          data: []
        };
      }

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
