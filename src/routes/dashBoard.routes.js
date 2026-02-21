var express = require("express");
var router = express.Router();
const { getDashBoardDocumentController} = require("../controller/dashBoard.controller");
const authMiddleware = require("../../middlewares/authMiddleware");
router.get("/getDashBoardDocument",
    authMiddleware,
     getDashBoardDocumentController);

module.exports = router;
