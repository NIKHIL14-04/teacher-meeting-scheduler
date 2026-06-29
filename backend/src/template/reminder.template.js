const reminderTemplate = (meeting) => {

    return `

        <h2>Meeting Reminder</h2>

        <p>

            Your meeting

            <b>${meeting.title}</b>

            starts in 30 minutes.

        </p>

        <a href="${meeting.meetingLink}">
            Join Meeting
        </a>

    `;

}

export default reminderTemplate;