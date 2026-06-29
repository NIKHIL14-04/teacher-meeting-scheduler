import Meeting from "../models/Meeting.js";

class MeetingRepository {
  // Create Meeting
  async create(data) {
    return await Meeting.create(data);
  }

  // Get Single Meeting
  async findById(id) {
    return await Meeting.findById(id)
      .populate("teacher", "name email")
      .populate("participants.candidate", "name email");
  }

  // Get All Meetings
  async findAll(filter = {}) {
    return await Meeting.find(filter)
      .populate("teacher", "name email")
      .populate("participants.candidate", "name email")
      .sort({ startTime: 1 });
  }

  // Update Meeting
  async update(id, data) {
    return await Meeting.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    })
      .populate("teacher", "name email")
      .populate("participants.candidate", "name email");
  }

  // Delete Meeting
  async delete(id) {
    return await Meeting.findByIdAndDelete(id);
  }

  // ===========================
  // Teacher Conflict Detection
  // ===========================
  async findConflictingMeeting(
    teacherId,
    startTime,
    endTime
  ) {
    const buffer = 15 * 60 * 1000;

    return await Meeting.findOne({
      teacher: teacherId,
      status: {
        $nin: ["Cancelled", "Rejected"],
      },
      startTime: {
        $lt: new Date(endTime.getTime() + buffer),
      },
      endTime: {
        $gt: new Date(startTime.getTime() - buffer),
      },
    });
  }

  // ===========================
  // Candidate Conflict
  // ===========================
  async findCandidateConflict(
    candidateId,
    startTime,
    endTime
  ) {
    return await Meeting.findOne({
      "participants.candidate": candidateId,
      status: {
        $nin: ["Cancelled", "Rejected"],
      },
      startTime: {
        $lt: endTime,
      },
      endTime: {
        $gt: startTime,
      },
    });
  }

  // ===========================
  // Update Meeting Status
  // ===========================
  async updateStatus(id, status) {
    return await Meeting.findByIdAndUpdate(
      id,
      {
        status,
      },
      {
        new: true,
        runValidators: true,
      }
    );
  }

  // ===========================
  // Dashboard Statistics
  // ===========================
  async getDashboard(teacherId) {
    return {
      total: await Meeting.countDocuments({
        teacher: teacherId,
      }),

      pending: await Meeting.countDocuments({
        teacher: teacherId,
        status: "Pending",
      }),

      accepted: await Meeting.countDocuments({
        teacher: teacherId,
        status: "Accepted",
      }),

      rejected: await Meeting.countDocuments({
        teacher: teacherId,
        status: "Rejected",
      }),

      completed: await Meeting.countDocuments({
        teacher: teacherId,
        status: "Completed",
      }),

      cancelled: await Meeting.countDocuments({
        teacher: teacherId,
        status: "Cancelled",
      }),
    };
  }

  // ===========================
  // Upcoming Meetings
  // ===========================
  async getUpcomingMeetings(teacherId) {
    return await Meeting.find({
      teacher: teacherId,
      startTime: {
        $gte: new Date(),
      },
      status: "Accepted",
    })
      .sort({ startTime: 1 })
      .populate("participants.candidate", "name email");
  }

  // ===========================
  // Today's Meetings
  // ===========================
  async getTodaysMeetings(teacherId) {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const end = new Date();
    end.setHours(23, 59, 59, 999);

    return await Meeting.find({
      teacher: teacherId,
      startTime: {
        $gte: start,
        $lte: end,
      },
    })
      .populate("participants.candidate", "name email")
      .sort({
        startTime: 1,
      });
  }

  async findMeetingsForReminder() {

  const now = new Date();

  const next30Minutes = new Date(
    now.getTime() + 30 * 60 * 1000
  );

  return await Meeting.find({

    status: "Scheduled",

    reminderSent: false,

    startTime: {
      $gte: now,
      $lte: next30Minutes,
    },

  })
    .populate("teacher")
    .populate("participants.candidate");

}
async markReminderSent(id) {

  return await Meeting.findByIdAndUpdate(
    id,
    {
      reminderSent: true,
    },
    {
      new: true,
    }
  );

}
}

export default new MeetingRepository();