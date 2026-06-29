import meetingRepository from "../repositories/meeting.repository.js";
import availabilityRepository from "../repositories/availability.repository.js";
import { getDayName, getTime } from "../utils/date.util.js";

class MeetingService {
  // ======================================
  // Create Meeting
  // ======================================
  async createMeeting(data) {
    await this.validateMeetingTime(data);

    await this.checkTeacherAvailability(data);

    await this.checkTeacherConflict(data);

    await this.checkCandidateConflict(data);

    const meeting = await meetingRepository.create(data);

    return meeting;
  }

  // ======================================
  // Get All Meetings
  // ======================================
  async getMeetings(filter = {}) {
    return await meetingRepository.findAll(filter);
  }

  // ======================================
  // Get Meeting By Id
  // ======================================
  async getMeeting(id) {
    const meeting = await meetingRepository.findById(id);

    if (!meeting) {
      throw new Error("Meeting not found");
    }

    return meeting;
  }

  // ======================================
  // Update Meeting
  // ======================================
  async updateMeeting(id, data) {
    const meeting = await meetingRepository.findById(id);

    if (!meeting) {
      throw new Error("Meeting not found");
    }

    if (meeting.status === "Completed") {
      throw new Error("Completed meeting cannot be updated.");
    }

    await this.validateMeetingTime(data);

    await this.checkTeacherAvailability(data);

    await this.checkTeacherConflict(data);

    await this.checkCandidateConflict(data);

    return await meetingRepository.update(id, data);
  }

  // ======================================
  // Delete Meeting
  // ======================================
  async deleteMeeting(id) {
    const meeting = await meetingRepository.findById(id);

    if (!meeting) {
      throw new Error("Meeting not found");
    }

    return await meetingRepository.delete(id);
  }

  // ======================================
  // Update Status
  // ======================================
  async updateMeetingStatus(id, status) {
    const meeting = await meetingRepository.findById(id);

    if (!meeting) {
      throw new Error("Meeting not found");
    }

    const allowedStatus = [
      "Pending",
      "Accepted",
      "Rejected",
      "Completed",
      "Cancelled",
    ];

    if (!allowedStatus.includes(status)) {
      throw new Error("Invalid meeting status.");
    }

    return await meetingRepository.updateStatus(id, status);
  }

  // ======================================
  // Dashboard
  // ======================================
  async getDashboard(teacherId) {
    return await meetingRepository.getDashboard(teacherId);
  }

  // ======================================
  // Upcoming Meetings
  // ======================================
  async getUpcomingMeetings(teacherId) {
    return await meetingRepository.getUpcomingMeetings(teacherId);
  }

  // ======================================
  // Today's Meetings
  // ======================================
  async getTodaysMeetings(teacherId) {
    return await meetingRepository.getTodaysMeetings(teacherId);
  }

  // ======================================
  // Validate Meeting Time
  // ======================================
  async validateMeetingTime(data) {
    const start = new Date(data.startTime);
    const end = new Date(data.endTime);

    if (isNaN(start) || isNaN(end)) {
      throw new Error("Invalid meeting date.");
    }

    if (start >= end) {
      throw new Error("End time must be greater than start time.");
    }

    if (start <= new Date()) {
      throw new Error("Meeting cannot be scheduled in the past.");
    }
  }

  // ======================================
  // Teacher Availability
  // ======================================
  async checkTeacherAvailability(data) {
    const day = getDayName(data.startTime);

    const schedule =
      await availabilityRepository.findScheduleByDay(
        data.teacher,
        day
      );

    if (!schedule) {
      throw new Error(
        `Teacher is not available on ${day}`
      );
    }

    const meetingStart = getTime(data.startTime);
    const meetingEnd = getTime(data.endTime);

    if (
      meetingStart < schedule.startTime ||
      meetingEnd > schedule.endTime
    ) {
      throw new Error(
        "Meeting is outside teacher working hours."
      );
    }
  }

  // ======================================
  // Teacher Conflict
  // ======================================
  async checkTeacherConflict(data) {
    const conflict =
      await meetingRepository.findConflictingMeeting(
        data.teacher,
        new Date(data.startTime),
        new Date(data.endTime)
      );

    if (conflict) {
      throw new Error(
        "Teacher already has another meeting."
      );
    }
  }

  // ======================================
  // Candidate Conflict
  // ======================================
  async checkCandidateConflict(data) {
    for (const participant of data.participants) {
      const conflict =
        await meetingRepository.findCandidateConflict(
          participant.candidate,
          new Date(data.startTime),
          new Date(data.endTime)
        );

      if (conflict) {
        throw new Error(
          `Candidate ${participant.candidate} already has another meeting.`
        );
      }
    }
  }
}

export default new MeetingService();