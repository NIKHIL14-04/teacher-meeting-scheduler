import meetingService from "../services/meeting.service.js";

class MeetingController {
  // ==========================================
  // Create Meeting
  // ==========================================
  async create(req, res, next) {
    try {
      const meeting = await meetingService.createMeeting(req.body);

      return res.status(201).json({
        success: true,
        message: "Meeting created successfully",
        data: meeting,
      });
    } catch (error) {
      next(error);
    }
  }

  // ==========================================
  // Get All Meetings
  // ==========================================
  async getAll(req, res, next) {
    try {
      const meetings = await meetingService.getMeetings(req.query);

      return res.status(200).json({
        success: true,
        count: meetings.length,
        data: meetings,
      });
    } catch (error) {
      next(error);
    }
  }

  // ==========================================
  // Get Single Meeting
  // ==========================================
  async getById(req, res, next) {
    try {
      const meeting = await meetingService.getMeeting(req.params.id);

      return res.status(200).json({
        success: true,
        data: meeting,
      });
    } catch (error) {
      next(error);
    }
  }

  // ==========================================
  // Update Meeting
  // ==========================================
  async update(req, res, next) {
    try {
      const meeting = await meetingService.updateMeeting(
        req.params.id,
        req.body
      );

      return res.status(200).json({
        success: true,
        message: "Meeting updated successfully",
        data: meeting,
      });
    } catch (error) {
      next(error);
    }
  }

  // ==========================================
  // Delete Meeting
  // ==========================================
  async delete(req, res, next) {
    try {
      await meetingService.deleteMeeting(req.params.id);

      return res.status(200).json({
        success: true,
        message: "Meeting deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  }

  // ==========================================
  // Update Meeting Status
  // ==========================================
  async updateStatus(req, res, next) {
    try {
      const { status } = req.body;

      const meeting = await meetingService.updateMeetingStatus(
        req.params.id,
        status
      );

      return res.status(200).json({
        success: true,
        message: "Meeting status updated successfully",
        data: meeting,
      });
    } catch (error) {
      next(error);
    }
  }

  // ==========================================
  // Dashboard
  // ==========================================
  async dashboard(req, res, next) {
    try {
      const teacherId = req.user._id;

      const dashboard = await meetingService.getDashboard(teacherId);

      return res.status(200).json({
        success: true,
        data: dashboard,
      });
    } catch (error) {
      next(error);
    }
  }

  // ==========================================
  // Upcoming Meetings
  // ==========================================
  async upcoming(req, res, next) {
    try {
      const teacherId = req.user._id;

      const meetings =
        await meetingService.getUpcomingMeetings(teacherId);

      return res.status(200).json({
        success: true,
        count: meetings.length,
        data: meetings,
      });
    } catch (error) {
      next(error);
    }
  }

  // ==========================================
  // Today's Meetings
  // ==========================================
  async today(req, res, next) {
    try {
      const teacherId = req.user._id;

      const meetings =
        await meetingService.getTodaysMeetings(teacherId);

      return res.status(200).json({
        success: true,
        count: meetings.length,
        data: meetings,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new MeetingController();