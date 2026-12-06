import { type SendMailOptions } from 'nodemailer';
interface SendEmailParams {
    to: string | string[];
    subject: string;
    html?: string;
    attachments?: SendMailOptions["attachments"];
}
export declare class EmailService {
    private readonly transporter;
    constructor();
    sendEmail: ({ to, subject, html, attachments }: SendEmailParams) => Promise<boolean>;
    generate_otp: () => Promise<string>;
}
declare const _default: EmailService;
export default _default;
//# sourceMappingURL=send.email.d.ts.map