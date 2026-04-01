const {
  addVendorService,
  getVendorService,
  updateVendorService,
  deleteVendorService
} = require("../services/vendorManagement.services");

const { callService } = require("./callServices");

const addVendorController = (req, res) => {
  callService(addVendorService, req, res);
};

const getVendorController = (req, res) => {
  callService(getVendorService, req, res);
};

const updateVendorController = (req, res) => {
  callService(updateVendorService, req, res);
};

const deleteVendorController = (req, res) => {
  callService(deleteVendorService, req, res);
};

module.exports = {
  addVendorController,
  getVendorController,
  updateVendorController,
  deleteVendorController
};