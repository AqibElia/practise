const express = require("express");

const router = express.Router();

router.get("/:id", (req, res) => {
    const visitorId = req.params.id;
    res.send("Visitor ID is " + visitorId);
});

module.exports = router;