import { v4 as uuid } from "uuid";

export const buildCalendarEvent = (meeting) => {

    return {

        summary: meeting.title,

        description: meeting.description,

        start: {
            dateTime: new Date(meeting.startTime),
            timeZone: "Asia/Kolkata"
        },

        end: {
            dateTime: new Date(meeting.endTime),
            timeZone: "Asia/Kolkata"
        },

        attendees: meeting.participants.map((p) => ({
            email: p.candidate.email
        })),

        conferenceData: {

            createRequest: {

                requestId: uuid()

            }

        }

    };

};