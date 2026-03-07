var express = require("express");
var router = express.Router();
const { getDashBoardDocumentController, addBranchNameController} = require("../controller/dashBoard.controller");
const authMiddleware = require("../../middlewares/authMiddleware");
router.get("/getDashBoardDocument",
    authMiddleware,
     getDashBoardDocumentController);
router.post("/addBranchName",
     addBranchNameController);
module.exports = router;
