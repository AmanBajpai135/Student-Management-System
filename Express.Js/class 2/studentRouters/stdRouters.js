const express = require("express");
const router = express.Router();
const stdController = require("../studentControllers/stdControllers");

// routes
router.post("/store", stdController.store);
router.get("/all", stdController.fetch_all);
router.get("/single/:id", stdController.fetch_one);
router.put("/update/:id", stdController.update);
router.delete("/delete/:id", stdController.destroy);
router.get("/stats", stdController.stats);

module.exports = router;
