var express = require("express");
var router = express.Router();

const {
  addWasteLogController,
  getWasteLogController,
  updateWasteLogController,
  deleteWasteLogController,
  getYearAndMonthWiseWasteLogsController
} = require("../controller/wasteLog.controller");

const authMiddleware = require("../../middlewares/authMiddleware");

router.post(
  "/addWasteLog",
  authMiddleware,
  addWasteLogController
);

router.get(
  "/getWasteLogs",
  authMiddleware,
  getWasteLogController
);
router.get(
  "/getYearAndMonthWiseWasteLogs",
  authMiddleware,
  getYearAndMonthWiseWasteLogsController
);

router.put(
  "/updateWasteLog/:id",
  authMiddleware,
  updateWasteLogController
);

router.delete(
  "/deleteWasteLog/:id",
  authMiddleware,
  deleteWasteLogController
);

module.exports = router;