var express = require("express");
var router = express.Router();
const authMiddleware = require("../../middlewares/authMiddleware");
const upload = require("../../middlewares/upload");
const {
  createProfileDataController,
  updateProfileDataController,
  getProfileDataController
} = require("../controller/profileData.controller");

router.post(
  "/createProfileData",
  upload.single("proofDocument"),
  createProfileDataController
);

router.post(
  "/updateProfileData",
  upload.single("proofDocument"),
  updateProfileDataController
);

router.post(
  "/getProfileData",
  authMiddleware,
  getProfileDataController
);


module.exports = router;
