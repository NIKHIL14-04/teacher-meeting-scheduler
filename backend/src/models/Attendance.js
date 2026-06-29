import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
  {
    meeting: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Meeting",
      required: true,
    },

    candidate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    joinTime: Date,

    leaveTime: Date,

    duration: Number,

    status: {
      type: String,
      enum: [
        "Present",
        "Absent",
        "Late",
        "Left Early",
      ],
      default: "Absent",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Attendance",
  attendanceSchema
);