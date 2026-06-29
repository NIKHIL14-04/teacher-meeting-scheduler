import { oauth2Client, calendar } from "../config/google.js";
import { buildCalendarEvent } from "../utils/calendar.util.js";

class CalendarService {

    async createCalendarEvent(accessToken, meeting) {

        oauth2Client.setCredentials({

            access_token: accessToken

        });

        const event =
            buildCalendarEvent(meeting);

        const response =
            await calendar.events.insert({

                calendarId: "primary",

                conferenceDataVersion: 1,

                sendUpdates: "all",

                requestBody: event

            });

        return {

            eventId: response.data.id,

            htmlLink: response.data.htmlLink,

            meetLink:
                response.data.conferenceData
                    ?.entryPoints?.find(
                        e => e.entryPointType === "video"
                    )?.uri ||

                response.data.hangoutLink ||

                null

        };

    }

    async updateCalendarEvent(
        accessToken,
        eventId,
        meeting
    ) {

        oauth2Client.setCredentials({

            access_token: accessToken

        });

        await calendar.events.update({

            calendarId: "primary",

            eventId,

            conferenceDataVersion: 1,

            requestBody:
                buildCalendarEvent(meeting)

        });

    }

    async deleteCalendarEvent(
        accessToken,
        eventId
    ) {

        oauth2Client.setCredentials({

            access_token: accessToken

        });

        await calendar.events.delete({

            calendarId: "primary",

            eventId

        });

    }

}

export default new CalendarService();