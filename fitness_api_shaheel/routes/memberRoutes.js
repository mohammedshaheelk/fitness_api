const express = require("express");
const router = express.Router();
const controller = require("../controllers/memberController");

router.post("/", controller.addMember);
router.put("/:id", controller.updateMember);
router.delete("/:id", controller.deleteMember);

module.exports = router;
