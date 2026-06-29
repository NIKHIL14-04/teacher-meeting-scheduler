import emailService from "./email.service.js";

import meetingInvitationTemplate from "../template/meetingInvitation.template.js";

import meetingCancellationTemplate from "../template/meetingCancellation.template.js";

import reminderTemplate from "../template/reminder.template.js";

class NotificationService {

    async sendMeetingInvitation(meeting) {

        for (const participant of meeting.participants) {

            await emailService.sendMail({

                to: participant.candidate.email,

                subject: "Meeting Invitation",

                html: meetingInvitationTemplate(meeting)

            });

        }

    }

    async sendCancellationEmail(meeting) {

        for (const participant of meeting.participants) {

            await emailService.sendMail({

                to: participant.candidate.email,

                subject: "Meeting Cancelled",

                html: meetingCancellationTemplate(meeting)

            });

        }

    }

    async sendReminder(meeting) {

        for (const participant of meeting.participants) {

            await emailService.sendMail({

                to: participant.candidate.email,

                subject: "Meeting Reminder",

                html: reminderTemplate(meeting)

            });

        }

    }

}

export default new NotificationService();