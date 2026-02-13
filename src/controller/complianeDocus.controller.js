const {
  createDocumentService,
  updateDocumentService,
  getDocumentService,
  deleteDocumentService
} = require("../services/complianeDocus.services");

const { callService } = require("./callServices");


const createDocumentController = async (req, res) => {
  callService(createDocumentService, req, res);
};

const updateDocumentController = async (req, res) => {
  callService(updateDocumentService, req, res);
};

const getDocumentController = async (req, res) => {
  callService(getDocumentService, req, res);
};

const deleteDocumentController = async (req, res) => {
  callService(deleteDocumentService, req, res);
};


module.exports = {
  createDocumentController,
  updateDocumentController,
  getDocumentController,
  deleteDocumentController
};
