import nodemailer from 'nodemailer';

const createTransporter = () => {
    return nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
};

/**
 * Send email notification for a new inquiry
 */
export const sendNotification = async (inquiry) => {
    try {
        const transporter = createTransporter();

        const mailOptions = {
            from: `"VBJ Website" <${process.env.EMAIL_USER}>`,
            to: process.env.NOTIFY_EMAIL,
            subject: `🔔 New Inquiry: ${inquiry.serviceRequired} — ${inquiry.name}`,
            html: `
                <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8f9fa; border-radius: 12px; overflow: hidden;">
                    <div style="background: linear-gradient(135deg, #0f1b2d, #1a2d4a); padding: 28px 32px;">
                        <h1 style="color: #ffffff; margin: 0; font-size: 22px;">📩 New Inquiry Received</h1>
                        <p style="color: rgba(255,255,255,0.7); margin: 6px 0 0; font-size: 14px;">VBJ Building Chemicals — Website Form</p>
                    </div>
                    <div style="padding: 28px 32px;">
                        <table style="width: 100%; border-collapse: collapse;">
                            <tr>
                                <td style="padding: 10px 0; border-bottom: 1px solid #e9ecef; color: #6c757d; font-size: 13px; width: 130px;">Name</td>
                                <td style="padding: 10px 0; border-bottom: 1px solid #e9ecef; font-weight: 600; color: #0f1b2d;">${inquiry.name}</td>
                            </tr>
                            <tr>
                                <td style="padding: 10px 0; border-bottom: 1px solid #e9ecef; color: #6c757d; font-size: 13px;">Phone</td>
                                <td style="padding: 10px 0; border-bottom: 1px solid #e9ecef; font-weight: 600; color: #0f1b2d;">
                                    <a href="tel:${inquiry.phone}" style="color: #ff8c00; text-decoration: none;">${inquiry.phone}</a>
                                </td>
                            </tr>
                            ${inquiry.email ? `
                            <tr>
                                <td style="padding: 10px 0; border-bottom: 1px solid #e9ecef; color: #6c757d; font-size: 13px;">Email</td>
                                <td style="padding: 10px 0; border-bottom: 1px solid #e9ecef; font-weight: 600; color: #0f1b2d;">
                                    <a href="mailto:${inquiry.email}" style="color: #ff8c00; text-decoration: none;">${inquiry.email}</a>
                                </td>
                            </tr>` : ''}
                            <tr>
                                <td style="padding: 10px 0; border-bottom: 1px solid #e9ecef; color: #6c757d; font-size: 13px;">Service</td>
                                <td style="padding: 10px 0; border-bottom: 1px solid #e9ecef; font-weight: 600; color: #ff8c00;">${inquiry.serviceRequired}</td>
                            </tr>
                            ${inquiry.message ? `
                            <tr>
                                <td style="padding: 10px 0; color: #6c757d; font-size: 13px; vertical-align: top;">Message</td>
                                <td style="padding: 10px 0; color: #0f1b2d; line-height: 1.6;">${inquiry.message}</td>
                            </tr>` : ''}
                        </table>
                    </div>
                    <div style="background: #e9ecef; padding: 16px 32px; text-align: center; font-size: 12px; color: #6c757d;">
                        This is an automated notification from your VBJ Building Chemicals website.
                    </div>
                </div>
            `
        };

        await transporter.sendMail(mailOptions);
        console.log(`📧 Notification email sent to ${process.env.NOTIFY_EMAIL}`);
    } catch (err) {
        console.error('⚠️  Email notification failed:', err.message);
    }
};
