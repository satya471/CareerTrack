
const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

const Application = require("../models/Application");
const authMiddleware = require("../middleware/authMiddleware");

// Protect every application route
router.use(authMiddleware);

// Validate MongoDB ID
const validateId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
      message: "Invalid application ID"
    });
  }

  next();
};

// GET: Fetch only logged-in user's applications
router.get("/", async (req, res) => {
  try {
    const applications = await Application.find({
      user: req.user.id
    }).sort({ createdAt: -1 });

    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch applications"
    });
  }
});

// GET: Fetch one application belonging to logged-in user
router.get("/:id", validateId, async (req, res) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    res.status(200).json(application);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch application"
    });
  }
});

// POST: Create application for logged-in user
router.post("/", async (req, res) => {
  try {
    const application = new Application({
      ...req.body,
      user: req.user.id
    });

    const savedApplication = await application.save();

    res.status(201).json(savedApplication);
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

// PUT: Update only logged-in user's application
router.put("/:id", validateId, async (req, res) => {
  try {
    const {
      user,
      _id,
      createdAt,
      updatedAt,
      ...updateData
    } = req.body;

    const updatedApplication = await Application.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id
      },
      { $set: updateData },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedApplication) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    res.status(200).json(updatedApplication);
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

// DELETE: Delete only logged-in user's application
router.delete("/:id", validateId, async (req, res) => {
  try {
    const deletedApplication = await Application.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!deletedApplication) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    res.status(200).json({
      message: "Application deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to delete application"
    });
  }
});

// POST: Add interview to user's application
router.post("/:id/interviews", validateId, async (req, res) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    application.interviews.push(req.body);
    await application.save();

    res.status(201).json(application);
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

// POST: Add follow-up to user's application
router.post("/:id/followups", validateId, async (req, res) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    application.followUps.push(req.body);
    await application.save();

    res.status(201).json(application);
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

module.exports = router;
