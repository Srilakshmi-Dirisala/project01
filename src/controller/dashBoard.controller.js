const {
  getDashBoardDocumentService,
  addBranchNameService,
  getUserManagementHospitalsService,
  getUserManagementClinicsService,
  getUseradminManagementDetailsService
} = require("../services/dashBoard.services");

const { callService } = require("./callServices");

const getDashBoardDocumentController = async (req, res) => {
  callService(getDashBoardDocumentService, req, res);
};

const addBranchNameController = async (req, res) => {
  callService(addBranchNameService, req, res);
};


const getUserManagementHospitalsController = async (req, res) => {
  callService(getUserManagementHospitalsService, req, res);
};

const getUserManagementClinicsController = async (req, res) => {
  callService(getUserManagementClinicsService, req, res);
};

const getUseradminManagementDetailsController = async (req, res) => {
  callService(getUseradminManagementDetailsService, req, res);
};
module.exports = {
 getDashBoardDocumentController,
 addBranchNameController,
 getUserManagementHospitalsController,
 getUserManagementClinicsController,
 getUseradminManagementDetailsController
};
