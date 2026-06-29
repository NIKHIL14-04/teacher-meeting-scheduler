const meetingCancellationTemplate = (meeting) => {

    return `

        <h2>Meeting Cancelled</h2>

        <p>

            Meeting

            <b>${meeting.title}</b>

            has been cancelled.

        </p>

    `;

}

export default meetingCancellationTemplate;