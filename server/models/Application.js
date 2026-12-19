
const mongoose = require("mongoose");

// Interview Schema
const interviewSchema = new mongoose.Schema(
  {
    round: {
      type: String,
      trim: true,
      default: ""
    },
    date: {
      type: Date,
      default: null
    },
    time: {
      type: String,
      default: ""
    },
    type: {
      type: String,
      enum: ["Technical", "HR", "Managerial", "Other"],
      default: "Other"
    },
    interviewer: {
      type: String,
      trim: true,
      default: ""
    },
    meetingLink: {
      type: String,
      trim: true,
      default: ""
    },
    notes: {
      type: String,
      default: ""
    },
    status: {
      type: String,
      enum: ["Scheduled", "Completed", "Cancelled"],
      default: "Scheduled"
    }
  },
  { timestamps: true }
);

// Follow-up Schema
const followUpSchema = new mongoose.Schema(
  {
    date: {
      type: Date,
      required: true
    },
    type: {
      type: String,
      enum: ["Email", "Call", "Message", "Other"],
      default: "Email"
    },
    notes: {
      type: String,
      default: ""
    },
    completed: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

// Application Schema
const applicationSchema = new mongoose.Schema(
  {
    // User Ownership
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      minlength: [2, "Company name must be at least 2 characters"]
    },

    role: {
      type: String,
      required: [true, "Job role is required"],
      trim: true,
      minlength: [2, "Job role must be at least 2 characters"]
    },

    location: {
      type: String,
      trim: true,
      default: ""
    },

    appliedDate: {
      type: Date,
      default: Date.now
    },

    status: {
      type: String,
      enum: [
        "Saved",
        "Applied",
        "Interview",
        "Assessment",
        "Offer",
        "Rejected",
        "Withdrawn"
      ],
      default: "Applied"
    },

    jobType: {
      type: String,
      enum: [
        "Full-time",
        "Part-time",
        "Internship",
        "Contract",
        "Freelance",
        ""
      ],
      default: ""
    },

    workMode: {
      type: String,
      enum: ["Remote", "Hybrid", "On-site", ""],
      default: ""
    },

    salary: {
      type: String,
      trim: true,
      default: ""
    },

    jobUrl: {
      type: String,
      trim: true,
      default: ""
    },

    source: {
      type: String,
      trim: true,
      default: ""
    },

    priority: {
      type: String,
      enum: ["High", "Medium", "Low"],
      default: "Medium"
    },

    followUpDate: {
      type: Date,
      default: null
    },

    interviewDate: {
      type: Date,
      default: null
    },

    contactPerson: {
      type: String,
      trim: true,
      default: ""
    },

    contactEmail: {
      type: String,
      trim: true,
      default: ""
    },

    recruiterEmail: {
      type: String,
      trim: true,
      default: ""
    },

    recruiterPhone: {
      type: String,
      trim: true,
      default: ""
    },

    description: {
      type: String,
      default: ""
    },

    notes: {
      type: String,
      default: ""
    },

    tags: {
      type: [String],
      default: []
    },

    interviews: {
      type: [interviewSchema],
      default: []
    },

    followUps: {
      type: [followUpSchema],
      default: []
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Application", applicationSchema);
