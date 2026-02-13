const cloudinary = require("../../utilis/cloudinary");
const ComplianceDocument = require("../models/complianeDocus.models");

const createDocumentService = async (req) => {
  try {
    const { userId, documentCategory, expiryDate } = req.body;

    if (!userId || !documentCategory || !expiryDate || !req.file) {
      return {
        status: 400,
        message: "All required fields must be provided",
        data: []
      };
    }

    // Upload PDF to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      resource_type: "raw",
      folder: "compliance_documents",
    });
 const ipAddress = req.ip || req.headers["x-forwarded-for"];

    const document = await ComplianceDocument.create({
      userId,
      documentCategory,
      documentUrl: result.secure_url,
      ipAddress,
      expiryDate
    });

    return {
      status: 201,
      message: "Document uploaded successfully",
      data: document
    };

  } catch (error) {
    console.error("Create Document Error:", error);
    return {
      status: 500,
      message: "Internal server error",
      data: []
    };
  }
};
const updateDocumentService = async (req) => {
  try {
    const { userId, documentId, documentCategory, expiryDate } = req.body;

    const document = await ComplianceDocument.findOne({
      _id: documentId,
      userId
    });

    if (!document) {
      return {
        status: 404,
        message: "Document not found",
        data: []
      };
    }

    // If new file uploaded
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        resource_type: "raw",
        folder: "compliance_documents",
      });

      document.documentUrl = result.secure_url;
    }

    if (documentCategory) {
      document.documentCategory = documentCategory;
    }

    if (expiryDate) {
      document.expiryDate = expiryDate;
    }

    await document.save();

    return {
      status: 200,
      message: "Document updated successfully",
      data: document
    };

  } catch (error) {
    console.error("Update Document Error:", error);
    return {
      status: 500,
      message: "Internal server error",
      data: []
    };
  }
};
const getDocumentService = async (req) => {
  try {
    const { userId } = req.params;

    const documents = await ComplianceDocument.find({ userId })
      .sort({ createdAt: -1 });

    const today = new Date();

    let activeCount = 0;
    let expiringSoonCount = 0;
    let expiredCount = 0;

    const formattedData = documents.map((doc, index) => {
      const expiry = new Date(doc.expiryDate);
      const diffDays = Math.ceil(
        (expiry - today) / (1000 * 60 * 60 * 24)
      );

      let status = "Active";

      if (diffDays <= 0) {
        status = "Critical Expired";
        expiredCount++;
      } else if (diffDays <= 7) {
        status = "Expiring Soon";
        expiringSoonCount++;
      } else {
        activeCount++;
      }

      return {
        sNo: index + 1,
        documentId: doc._id,
        timestamp: doc.createdAt,
        documentUploaded: doc.documentCategory,
        documentLink: doc.documentUrl, // ✅ Added
        ipAddress: doc.ipAddress,
        status,
        expiryDate: doc.expiryDate
      };
    });

    return {
      status: 200,
      message: "Audit log fetched successfully",
      data: {
        summary: {
          activeDocuments: activeCount,
          expiringSoon: expiringSoonCount,
          criticalExpired: expiredCount
        },
        logs: formattedData
      }
    };

  } catch (error) {
    console.error("Get Audit Log Error:", error);
    return {
      status: 500,
      message: "Internal server error",
      data: []
    };
  }
};


const deleteDocumentService = async (req) => {
  try {
    const { userId, documentId } = req.params;

    const document = await ComplianceDocument.findOneAndDelete({
      _id: documentId,
      userId
    });

    if (!document) {
      return {
        status: 404,
        message: "Document not found",
        data: []
      };
    }

    return {
      status: 200,
      message: "Document deleted successfully",
      data: []
    };

  } catch (error) {
    console.error("Delete Document Error:", error);
    return {
      status: 500,
      message: "Internal server error",
      data: []
    };
  }
};

module.exports = {
  createDocumentService,
  updateDocumentService,
  getDocumentService,
  deleteDocumentService
};