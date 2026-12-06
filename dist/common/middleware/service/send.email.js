import nodemailer, {} from 'nodemailer';
import { randomInt } from "crypto";
export class EmailService {
    transporter;
    constructor() {
        this.transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: "mohandelgn88889@gmail.com",
                pass: "bpaydzhqdfhpfwwa"
            }
        });
    }
    sendEmail = async ({ to, subject, html, attachments }) => {
        const info = await this.transporter.sendMail({
            from: '"Mohand" <mohandelgn88889@example.com>',
            to,
            subject,
            html: html || "",
            attachments: attachments || []
        });
        return info.accepted.length > 0;
    };
    generate_otp = async () => {
        return randomInt(1000, 10000).toString();
    };
}
export default new EmailService();
//# sourceMappingURL=send.email.js.map