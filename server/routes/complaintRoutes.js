const express = require("express");
const router = express.Router();
const Complaint = require("../models/Complaint");


// Get all complaints (Admin use)
router.get("/", async (req, res) => {
    try {
        const complaints = await Complaint.find();

        res.status(200).json(complaints);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// Get complaints of a particular user
router.get("/user/:id", async (req, res) => {
    try {

        const complaints = await Complaint.find({
            user: req.params.id
        });

        res.status(200).json(complaints);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});
// Create a new complaint
router.post("/", async (req, res) => {
    try {

        const complaint = new Complaint({
            user: req.body.user,
            title: req.body.title,
            description: req.body.description,
            category: req.body.category
        });

        await complaint.save();

        res.status(201).json({
            message: "Complaint Submitted Successfully",
            complaint
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});
// Update complaint status
router.put("/:id", async (req, res) => {
    try {

        const complaint = await Complaint.findByIdAndUpdate(
            req.params.id,
            {
                status: req.body.status
            },
            {
                new: true
            }
        );

        res.status(200).json({
            message: "Complaint Status Updated",
            complaint
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});


module.exports = router;