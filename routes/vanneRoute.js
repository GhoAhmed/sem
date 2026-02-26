const express = require("express");
const router = express.Router();
const vanneController = require("../controllers/vanneController");

router.get("/vannes", vanneController.getAllVannes);
router.post("/vannes", vanneController.createVanne);
router.put("/vannes/:id", vanneController.updateVanne);
router.delete("/vannes/:id", vanneController.deleteVanne);

module.exports = router;
