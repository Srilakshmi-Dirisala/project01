const mongoose = require("mongoose");
const ComplianceDocument = require("../models/complianeDocus.models");
const Register = require("../models/auth.models"); // ✅ add this

const getDashBoardDocumentService = async (req) => {
  try {
    console.log("Request received:", req.user);

    const role = req.user?.role;
    const userId = req.user?.userId;

    let query = {};

    // ✅ Super Admin → all docs
    if (role === "superAdmin") {
      query = {};
    }

    // ✅ Admin → only their docs
    else if (role === "admin") {
      if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
        return {
          status: 400,
          message: "Invalid userId",
          data: []
        };
      }

      query = { userId: new mongoose.Types.ObjectId(userId) };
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
          totalDocuments:totalDocuments,
          // ✅ include only for superAdmin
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

module.exports = {
  getDashBoardDocumentService
};