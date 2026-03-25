const {
  addWasteLogService,
  getWasteLogService,
  updateWasteLogService,
  deleteWasteLogService,
  getYearAndMonthWiseWasteLogsService
} = require("../services/wasteLog.services");

const { callService } = require("./callServices");

const addWasteLogController = async (req, res) => {
  callService(addWasteLogService, req, res);
};

const getWasteLogController = async (req, res) => {
  callService(getWasteLogService, req, res);
};

const getYearAndMonthWiseWasteLogsController = async (req, res) => {
  callService(getYearAndMonthWiseWasteLogsService, req, res);
};
const updateWasteLogController = async (req, res) => {
  callService(updateWasteLogService, req, res);
};

const deleteWasteLogController = async (req, res) => {
  callService(deleteWasteLogService, req, res);
};

module.exports = {
  addWasteLogController,
  getWasteLogController,
  updateWasteLogController,
  deleteWasteLogController,
  getYearAndMonthWiseWasteLogsController
};