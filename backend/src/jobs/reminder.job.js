import meetingRepository from "../repositories/meeting.repository.js";
import notificationService from "../services/notification.service.js";

class ReminderJob {

  async execute() {

    const meetings =
      await meetingRepository.findMeetingsForReminder();

    for (const meeting of meetings) {

      try {

        await notificationService.sendReminder(
          meeting
        );

        await meetingRepository.markReminderSent(
          meeting._id
        );

        console.log(
          `Reminder sent for meeting: ${meeting.title}`
        );

      } catch (error) {

        console.log(error.message);

      }

    }

  }

}

export default new ReminderJob();