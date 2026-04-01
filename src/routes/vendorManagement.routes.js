const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middlewares/authMiddleware");
const upload = require("../../middlewares/uploads"); // your multer config

const {
  addVendorController,
  getVendorController,
  updateVendorController,
  deleteVendorController
} = require("../controller/vendorManagement.controller");


// ADD VENDOR
router.post(
  "/addVendor",
  authMiddleware,
  upload.fields([
    { name: "license", maxCount: 1 },
    { name: "agreement", maxCount: 1 }
  ]),
  addVendorController
);

// GET VENDORS
router.get("/getVendor/:userId",
    // authMiddleware, 
     getVendorController);

// UPDATE
router.put(
  "/updateVendor/:userId",
  authMiddleware,
  upload.fields([
    { name: "license", maxCount: 1 },
    { name: "agreement", maxCount: 1 }
  ]),
  updateVendorController
);

// DELETE
router.delete("/deleteVendor/:userId", authMiddleware, deleteVendorController);

module.exports = router;