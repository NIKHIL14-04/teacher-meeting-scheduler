import transporter from "../config/mail.config.js";

class EmailService {

    async sendMail(options) {

        return await transporter.sendMail({

            from: process.env.MAIL_FROM,

            to: options.to,

            subject: options.subject,

            html: options.html

        });

    }

}

export default new EmailService();