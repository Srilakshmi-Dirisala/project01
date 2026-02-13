var express = require("express");
var router = express.Router();

const upload = require("../../middlewares/uploads");
const {
  createDocumentController,
  updateDocumentController,
  getDocumentController,
  deleteDocumentController
} = require("../controller/complianeDocus.controller");

router.post(
  "/createDocument",
  upload.single("proofDocument"),
  createDocumentController
);

router.put(
  "/updateDocument",
  upload.single("proofDocument"),
  updateDocumentController
);

router.get("/getDocument/:userId", getDocumentController);

router.delete("/deleteDocument/:userId", deleteDocumentController);

module.exports = router;
