const {
  getDashBoardDocumentService,
  addBranchNameService
} = require("../services/dashBoard.services");

const { callService } = require("./callServices");

const getDashBoardDocumentController = async (req, res) => {
  callService(getDashBoardDocumentService, req, res);
};

const addBranchNameController = async (req, res) => {
  callService(addBranchNameService, req, res);
};
module.exports = {
 getDashBoardDocumentController,
 addBranchNameController
};
