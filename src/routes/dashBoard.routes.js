var express = require("express");
var router = express.Router();
const { getDashBoardDocumentController, addBranchNameController, getUserManagementHospitalsController, getUserManagementClinicsController, getUseradminManagementDetailsController } = require("../controller/dashBoard.controller");
const authMiddleware = require("../../middlewares/authMiddleware");
router.get("/getDashBoardDocument",
     authMiddleware,
     getDashBoardDocumentController);
router.post("/addBranchName",
     addBranchNameController);
router.get("/getUserManagementHospitals",
     // authMiddleware,
     getUserManagementHospitalsController);

router.get("/getUserManagementClinics",
     // authMiddleware,
     getUserManagementClinicsController);
router.get("/getUseradminManagementDetails",
     // authMiddleware,
     getUseradminManagementDetailsController);
module.exports = router;
