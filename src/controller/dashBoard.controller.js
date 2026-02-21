const {
  getDashBoardDocumentService
} = require("../services/dashBoard.services");

const { callService } = require("./callServices");

const getDashBoardDocumentController = async (req, res) => {
  callService(getDashBoardDocumentService, req, res);
};

module.exports = {
 getDashBoardDocumentController
};
