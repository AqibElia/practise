const express = require("express");
const { route } = require("./visitorRoutes");
const router = express.Router();
router.post("/", (req,res)=>{
    const student = req.body;
    if(!student.name){
        return res.status(400).json({
            message:"student name is required"
        });
    }
    res.status(201).json({
        message:"Student recived successfully",
        data: student
    });
});
module.exports= router;