const {
  createClinicService,
  updateClinicService,
  getClinicService
} = require("../services/profileData.services");

const { callService } = require("./callServices");

const createProfileDataController = async (req, res) => {
  callService(createClinicService, req, res);
};

const updateProfileDataController = async (req, res) => {
  callService(updateClinicService, req, res);
};

const getProfileDataController = async (req, res) => {
  callService(getClinicService, req, res);
};

module.exports = {
  createProfileDataController,
  updateProfileDataController,
  getProfileDataController
};
