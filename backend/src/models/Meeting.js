import mongoose from "mongoose";

const participantSchema = new mongoose.Schema(
  {
    candidate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: ["Pending", "Accepted", "Rejected"],
      default: "Pending",
    },
  },
  { _id: false },
);

const meetingSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    reminderSent: {
      type: Boolean,
      default: false,
    },
    eventId: {
      type: String,
      default: null,
    },

    meetingLink: {
      type: String,
      default: null,
    },

    calendarLink: {
      type: String,
      default: null,
    },

    description: {
      type: String,
      default: "",
    },

    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    participants: [participantSchema],

    meetingType: {
      type: String,
      enum: [
        "Interview",
        "Technical Assessment",
        "Training",
        "Classroom",
        "Mentorship",
        "Mock Interview",
        "Group Discussion",
      ],
      required: true,
    },

    startTime: {
      type: Date,
      required: true,
    },

    endTime: {
      type: Date,
      required: true,
    },

    googleEventId: String,

    googleMeetLink: String,

    recurring: {
      type: Boolean,
      default: false,
    },

    recurrenceRule: String,

    status: {
      type: String,
      enum: ["Upcoming", "Completed", "Cancelled"],
      default: "Upcoming",
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Meeting", meetingSchema);
