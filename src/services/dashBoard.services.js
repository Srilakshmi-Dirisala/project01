const mongoose = require("mongoose");
const ComplianceDocument = require("../models/complianeDocus.models");
const Register = require("../models/auth.models");
const Clinic = require("../models/profileData.model");
const sendMail = require("../../utilis/sendMail");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const Document = require("../models/complianeDocus.models");
const getDashBoardDocumentService = async (req) => {
  try {

    console.log("Request received:", req.user);

    const role = req.user?.role;
    const userId = req.user?.userId;

    let query = {};

    //  Super Admin → all documents
    if (role === "superAdmin") {
      query = {};
    }

    //  Clinic → only their documents
    else if (role === "clinic") {

      if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
        return {
          status: 400,
          message: "Invalid userId",
          data: []
        };
      }

      query = { userId: new mongoose.Types.ObjectId(userId) };
    }

    //  Admin → documents of clinics assigned to them
    else if (role === "admin") {

      const clinics = await Clinic.find({
        adminUserId: userId,
        status: 1
      }).select("userId");

      // get userIds of clinics
      const clinicUserIds = clinics.map(c => c.userId);

      query = {
        userId: { $in: clinicUserIds }
      };
    }
    else {
      return {
        status: 403,
        message: "Unauthorized access",
        data: []
      };
    }

    console.log("query", query);

    const documents = await ComplianceDocument.find(query)
      .sort({ createdAt: -1 });

    const today = new Date();

    let activeCount = 0;
    let expiringSoonCount = 0;
    let expiredCount = 0;

    const formattedData = documents.map((doc, index) => {

      const expiry = new Date(doc.expiryDate);
      const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

      let status = "Active";

      if (diffDays <= 0) {
        status = "Critical Expired";
        expiredCount++;
      }
      else if (diffDays <= 7) {
        status = "Expiring Soon";
        expiringSoonCount++;
      }
      else {
        activeCount++;
      }

      return {
        sNo: index + 1,
        documentId: doc._id,
        userId: doc.userId,
        timestamp: doc.createdAt,
        documentUploaded: doc.documentCategory,
        documentLink: doc.documentUrl,
        ipAddress: doc.ipAddress,
        status,
        expiryDate: doc.expiryDate
      };
    });

    let totalDocuments = undefined;
    let totalOrganizations = undefined;

    if (role === "superAdmin") {

      totalDocuments = await ComplianceDocument.countDocuments();

      totalOrganizations = await Register.countDocuments({
        role: { $ne: "superAdmin" }
      });
    }

    return {
      status: 200,
      message: "Documents fetched successfully",
      data: {
        summary: {
          activeDocuments: activeCount,
          expiringSoon: expiringSoonCount,
          criticalExpired: expiredCount,

          ...(role === "superAdmin" && {
            totalDocuments,
            totalOrganizations
          })
        },
        logs: formattedData
      }
    };

  } catch (error) {

    console.error("Get Documents Error:", error);

    return {
      status: 500,
      message: "Internal server error",
      data: []
    };
  }
};

const addBranchNameService = async (req) => {
  try {

    const { email, branchName, branchAddress, phoneNumber, adminUserId, noOfStaff, branchCode } = req.body;

    if (!email) {
      return {
        status: 400,
        message: "Email is required",
        data: []
      };
    }

    // check if already exists (avoid duplicate users)
    const existingUser = await Register.findOne({ email });

    if (existingUser) {
      return {
        status: 400,
        message: "Clinic already registered with this email",
        data: []
      };
    }

    // generate secure password
    const generatedPassword = crypto.randomBytes(4).toString("hex");

    const hashedPassword = await bcrypt.hash(generatedPassword, 10);

    // create new clinic user
    const newClinic = await Register.create({
      email,
      role: "clinic",
      branchName,
      address: branchAddress,
      phone: phoneNumber,
      adminUserId,
      password: hashedPassword,
      status: 1,
      noOfStaff: noOfStaff || 0,
      branchCode: branchCode || null
    });

    // remove sensitive fields from response
    const responseData = {
      _id: newClinic._id,
      email: newClinic.email,
      role: newClinic.role,
      branchName: newClinic.branchName,
      address: newClinic.address,
      phone: newClinic.phone,
      status: newClinic.status,
      adminUserId: newClinic.adminUserId,
      noOfStaff: noOfStaff || 0,
      branchCode: branchCode || null
    };

    // email template
    const emailHtml = `
      <h3>Clinic Login Credentials</h3>
      <p>Your clinic has been successfully registered.</p>

      <p><b>Email:</b> ${email}</p>
      <p><b>Password:</b> ${generatedPassword}</p>

      <p>Please login and change your password after first login.</p>
    `;

    await sendMail(
      email,
      "Clinic Login Credentials",
      emailHtml
    );

    return {
      status: 200,
      message: "Clinic registered and credentials sent successfully",
      data: responseData
    };

  } catch (error) {

    console.error("Add Branch Error:", error);

    return {
      status: 500,
      message: "Internal server error",
      data: []
    };
  }
};



const getUserManagementHospitalsService = async (req) => {
  try {

    const hospitals = await Register.find({ role: "hospital" })
      .select("-password -resetOtp -otpExpiry")
      .sort({ createdAt: -1 });

    const result = [];

    for (let i = 0; i < hospitals.length; i++) {
      const hospital = hospitals[i];

      //  Get Admin Name
      let adminName = "-";
      if (hospital.adminUserId) {
        const admin = await Register.findById(hospital.adminUserId);
        adminName = admin?.name || "-";
      }

      //  Branch Count (clinics under this hospital)
      const branchCount = await Register.countDocuments({
        role: "clinic",
        adminUserId: hospital._id
      });

      //  Document Count
      const documentCount = await Document.countDocuments({
        hospitalId: hospital._id
      });

      //  Compliance Score (dummy for now)
      const complianceScore = Math.floor(Math.random() * 40) + 60; // 60–100%

      //  Status logic
      let status = "Compliant";
      if (complianceScore < 70) status = "Critical";
      else if (complianceScore < 85) status = "Warning";

      result.push({
        sNo: i + 1,
        hospitalId: hospital._id,
        hospitalName: hospital.clinicName || hospital.name,
        assignedAdmin: adminName,
        branchCount: `${branchCount} branches`,
        complianceScore: `${complianceScore}%`,
        documents: `${documentCount} docs`,
        status
      });
    }

    return {
      status: 200,
      message: "Hospital dashboard data fetched successfully",
      data: result
    };

  } catch (error) {
    console.error("Hospital Dashboard Error:", error);

    return {
      status: 500,
      message: "Internal server error",
      data: []
    };
  }
};


const getUserManagementClinicsService = async (req) => {
  try {

    const clinics = await Register.find({ role: "clinic" })
      .select("-password -resetOtp -otpExpiry")
      .sort({ createdAt: -1 });

    const result = [];

    for (let i = 0; i < clinics.length; i++) {
      const clinic = clinics[i];

      //  Get Admin Name
      let adminName = "-";

      if (clinic.adminUserId) {
        console.log("clinic.adminUserId",clinic.adminUserId);
        
        const admin = await Register.findById(clinic.adminUserId).select("name");
        adminName = admin?.name || "-";
      }

      //  Branch Count (clinics under this hospital)
      const branchCount = await Register.countDocuments({
        role: "clinic",
        adminUserId: clinics._id
      });

      //  Document Count
      const documentCount = await Document.countDocuments({
        clinicUserIds: clinics._id
      });

      //  Compliance Score (dummy for now)
      const complianceScore = Math.floor(Math.random() * 40) + 60; // 60–100%

      //  Status logic
      let status = "Compliant";
      if (complianceScore < 70) status = "Critical";
      else if (complianceScore < 85) status = "Warning";

      result.push({
        sNo: i + 1,
        clinicId: clinic._id,
        clinicName: clinic.clinicName || clinic.name,
        assignedAdmin: adminName,
        branchCount: `${branchCount} branches`,
        complianceScore: `${complianceScore}%`,
        documents: `${documentCount} docs`,
        status
      });
    }

    return {
      status: 200,
      message: "Hospital dashboard data fetched successfully",
      data: result
    };

  } catch (error) {
    console.error("Hospital Dashboard Error:", error);

    return {
      status: 500,
      message: "Internal server error",
      data: []
    };
  }
};



const getUseradminManagementDetailsService = async (req) => {
  try {

    // Get all admins
    const admins = await Register.find({ role: "admin" })
      .select("-password -resetOtp -otpExpiry")
      .sort({ createdAt: -1 });

    const result = [];

    for (let i = 0; i < admins.length; i++) {
      const admin = admins[i];

      //  Hospital Count (Clinics under this admin)
      const hospitalCount = await Register.countDocuments({
        role: "clinic",
        adminUserId: admin._id
      });

      //  Branch Count (if you have sub-branches under clinics)
      const branchCount = await Register.countDocuments({
        role: "branch", // change if different in your DB
        adminUserId: admin._id
      });

      //  Document Count
      const documentCount = await Document.countDocuments({
        adminUserId: admin._id
      });

      //  Compliance Score (dummy logic)
      const complianceScore = Math.floor(Math.random() * 40) + 60;

      //  Status Logic
      let status = "Compliant";
      if (complianceScore < 70) status = "Critical";
      else if (complianceScore < 85) status = "Warning";

      result.push({
        sNo: i + 1,
        adminId: admin._id,
        adminName: admin.name,
        email: admin.email,

        hospitalCount: `${hospitalCount} hospitals`,
        branchCount: `${branchCount} branches`,
        complianceScore: `${complianceScore}%`,
        documents: `${documentCount} docs`,
        status
      });
    }

    return {
      status: 200,
      message: "Admin dashboard data fetched successfully",
      data: result
    };

  } catch (error) {
    console.error("Admin Dashboard Error:", error);

    return {
      status: 500,
      message: "Internal server error",
      data: []
    };
  }
};
module.exports = {
  getDashBoardDocumentService, addBranchNameService, getUserManagementHospitalsService,
  getUserManagementClinicsService,getUseradminManagementDetailsService
};