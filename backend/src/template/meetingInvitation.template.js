const meetingInvitationTemplate = (meeting) => {

    return `
        <h2>Meeting Invitation</h2>

        <p>Hello,</p>

        <p>You have been invited to a meeting.</p>

        <table border="1" cellpadding="8">

            <tr>
                <td><b>Title</b></td>
                <td>${meeting.title}</td>
            </tr>

            <tr>
                <td><b>Teacher</b></td>
                <td>${meeting.teacher.name}</td>
            </tr>

            <tr>
                <td><b>Start</b></td>
                <td>${new Date(meeting.startTime).toLocaleString()}</td>
            </tr>

            <tr>
                <td><b>End</b></td>
                <td>${new Date(meeting.endTime).toLocaleString()}</td>
            </tr>

            <tr>
                <td><b>Google Meet</b></td>
                <td>
                    <a href="${meeting.meetingLink}">
                        Join Meeting
                    </a>
                </td>
            </tr>

        </table>

        <br/>

        <p>Thanks</p>

    `;

}

export default meetingInvitationTemplate;