const Vendor = require("../models/vendorManagement.models");
const cloudinary = require("../../utilis/cloudinary");


// ADD VENDOR
const addVendorService = async (req) => {
  try {
    const userId = req.user?.userId;

    const {
      companyName,
      companyEmail,
      phoneNumber,
      companyAddress
    } = req.body;

    if (!companyName || !companyEmail || !phoneNumber || !companyAddress) {
      return {
        status: 400,
        message: "Required fields missing",
        data: []
      };
    }

    let licenseUrl = "";
    let agreementUrl = "";

    // Upload License
    if (req.files?.license) {
      const upload = await cloudinary.uploader.upload(req.files.license[0].path, {
        folder: "vendor/licenses"
      });
      licenseUrl = upload.secure_url;
    }

    // Upload Agreement
    if (req.files?.agreement) {
      const upload = await cloudinary.uploader.upload(req.files.agreement[0].path, {
        folder: "vendor/agreements"
      });
      agreementUrl = upload.secure_url;
    }

    const vendor = await Vendor.create({
      userId,
      companyName,
      companyEmail,
      phoneNumber,
      companyAddress,
      licenseUrl,
      agreementUrl
    });

    return {
      status: 201,
      message: "Vendor added successfully",
      data: vendor
    };

  } catch (error) {
    console.error("Add Vendor Error:", error);

    return {
      status: 500,
      message: "Internal server error",
      data: []
    };
  }
};


// GET VENDORS (Clinic + Admin both)
const getVendorService = async (req) => {
  try {
    const userId = req.params?.userId;

    const vendors = await Vendor.find({ userId }).sort({ createdAt: -1 });

    const formatted = vendors.map((v, index) => ({
      sNo: index + 1,
      vendorId: v._id,
      companyName: v.companyName,
      email: v.companyEmail,
      phone: v.phoneNumber,
      address: v.companyAddress,
      licenseUrl: v.licenseUrl,
      agreementUrl: v.agreementUrl,
      createdAt: v.createdAt
    }));

    return {
      status: 200,
      message: "Vendors fetched successfully",
      data: formatted
    };

  } catch (error) {
    console.error("Get Vendor Error:", error);

    return {
      status: 500,
      message: "Internal server error",
      data: []
    };
  }
};


// UPDATE VENDOR
const updateVendorService = async (req) => {
  try {
    const vendorId = req.params.id;

    let updateData = { ...req.body };

    // Update License
    if (req.files?.license) {
      const upload = await cloudinary.uploader.upload(req.files.license[0].path, {
        folder: "vendor/licenses"
      });
      updateData.licenseUrl = upload.secure_url;
    }

    // Update Agreement
    if (req.files?.agreement) {
      const upload = await cloudinary.uploader.upload(req.files.agreement[0].path, {
        folder: "vendor/agreements"
      });
      updateData.agreementUrl = upload.secure_url;
    }

    const updated = await Vendor.findByIdAndUpdate(
      vendorId,
      updateData,
      { new: true }
    );

    if (!updated) {
      return {
        status: 404,
        message: "Vendor not found",
        data: []
      };
    }

    return {
      status: 200,
      message: "Vendor updated successfully",
      data: updated
    };

  } catch (error) {
    console.error("Update Vendor Error:", error);

    return {
      status: 500,
      message: "Internal server error",
      data: []
    };
  }
};


// DELETE VENDOR
const deleteVendorService = async (req) => {
  try {
    const vendorId = req.params.id;

    const deleted = await Vendor.findByIdAndDelete(vendorId);

    if (!deleted) {
      return {
        status: 404,
        message: "Vendor not found",
        data: []
      };
    }

    return {
      status: 200,
      message: "Vendor deleted successfully",
      data: deleted
    };

  } catch (error) {
    console.error("Delete Vendor Error:", error);

    return {
      status: 500,
      message: "Internal server error",
      data: []
    };
  }
};


module.exports = {
  addVendorService,
  getVendorService,
  updateVendorService,
  deleteVendorService
};