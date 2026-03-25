const mongoose = require("mongoose");
const WasteLog = require("../models/wasteLog.models");


// ADD WASTE LOG
const addWasteLogService = async (req) => {
  try {

    const userId = req.user?.userId;

    const {
      wasteCategory,
      quantity,
      department,
      wasteCollectionAgency,
      vendorCollected,
      dateOfGeneration
    } = req.body;

    if (!wasteCategory || !quantity || !department) {
      return {
        status: 400,
        message: "Required fields missing",
        data: []
      };
    }

    const newWaste = await WasteLog.create({
      userId,
      wasteCategory,
      quantity,
      department,
      wasteCollectionAgency,
      vendorCollected,
      dateOfGeneration
    });

    return {
      status: 201,
      message: "Waste log added successfully",
      data: newWaste
    };

  } catch (error) {

    console.error("Add Waste Log Error:", error);

    return {
      status: 500,
      message: "Internal server error",
      data: []
    };
  }
};


// GET WASTE LOGS
const getWasteLogService = async (req) => {

  try {

    const userId = req.user?.userId;

    const logs = await WasteLog.find({ userId })
      .sort({ createdAt: -1 });

    const formatted = logs.map((log, index) => ({
      sNo: index + 1,
      wasteLogId: log._id,
      wasteCategory: log.wasteCategory,
      quantity: log.quantity + "kg",
      department: log.department,
      uploadDate: log.createdAt
    }));

    return {
      status: 200,
      message: "Waste logs fetched successfully",
      data: formatted
    };

  } catch (error) {

    console.error("Get Waste Logs Error:", error);

    return {
      status: 500,
      message: "Internal server error",
      data: []
    };
  }
};

const getYearAndMonthWiseWasteLogsService = async (req) => {
  try {
    const userId = req.user?.userId;

    const logs = await WasteLog.find({ userId })
      .sort({ createdAt: -1 });

    const result = [];

    logs.forEach((log) => {
      const date = new Date(log.createdAt);
      const year = date.getFullYear();
      const month = date.getMonth() + 1;

      // Find or create year
      let yearObj = result.find(y => y.year === year);
      if (!yearObj) {
        yearObj = {
          year: year,
          months: []
        };
        result.push(yearObj);
      }

      // Find or create month inside year
      let monthObj = yearObj.months.find(m => m.month === month);
      if (!monthObj) {
        monthObj = {
          month: month,
          logs: []
        };
        yearObj.months.push(monthObj);
      }

      // Push log
      monthObj.logs.push({
        sNo: monthObj.logs.length + 1,
        wasteLogId: log._id,
        wasteCategory: log.wasteCategory,
        quantity: log.quantity + "kg",
        department: log.department,
        uploadDate: log.createdAt
      });
    });

    return {
      status: 200,
      message: "Waste logs (year & month wise) fetched successfully",
      data: result
    };

  } catch (error) {
    console.error("Get Waste Logs Error:", error);

    return {
      status: 500,
      message: "Internal server error",
      data: []
    };
  }
};
// UPDATE WASTE LOG
const updateWasteLogService = async (req) => {

  try {

    const wasteId = req.params.id;

    const updated = await WasteLog.findByIdAndUpdate(
      wasteId,
      req.body,
      { new: true }
    );

    if (!updated) {
      return {
        status: 404,
        message: "Waste log not found",
        data: []
      };
    }

    return {
      status: 200,
      message: "Waste log updated successfully",
      data: updated
    };

  } catch (error) {

    console.error("Update Waste Error:", error);

    return {
      status: 500,
      message: "Internal server error",
      data: []
    };
  }
};


// DELETE WASTE LOG
const deleteWasteLogService = async (req) => {

  try {

    const wasteId = req.params.id;

    const deleted = await WasteLog.findByIdAndDelete(wasteId);

    if (!deleted) {
      return {
        status: 404,
        message: "Waste log not found",
        data: []
      };
    }

    return {
      status: 200,
      message: "Waste log deleted successfully",
      data: deleted
    };

  } catch (error) {

    console.error("Delete Waste Error:", error);

    return {
      status: 500,
      message: "Internal server error",
      data: []
    };
  }
};

module.exports = {
  addWasteLogService,
  getWasteLogService,
  updateWasteLogService,
  deleteWasteLogService,
  getYearAndMonthWiseWasteLogsService
};