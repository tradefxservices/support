import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
// import { Mailer } from 'nodemailer/lib/mailer'; // Removed incorrect import

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const clientEmail = formData.get('email') as string;
    const clientMessage = formData.get('message') as string;
    const attachmentFile = formData.get('attachment') as File | null;

    if (!clientEmail || !clientMessage) {
      return NextResponse.json({ error: 'Email and message are required' }, { status: 400 });
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const supportReceiverEmail = process.env.SUPPORT_RECEIVER_EMAIL;

    if (!smtpHost || !smtpUser || !smtpPass || !supportReceiverEmail) {
      console.error('Missing SMTP or SUPPORT_RECEIVER_EMAIL environment variables.');
      return NextResponse.json({ error: 'Server is not configured for email sending.' }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465, // Use true for port 465, false for other ports
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const attachments: nodemailer.SendMailOptions['attachments'] = []; // Corrected type
    if (attachmentFile && attachmentFile.size > 0) {
      const buffer = Buffer.from(await attachmentFile.arrayBuffer());
      attachments.push({
        filename: attachmentFile.name,
        content: buffer,
        contentType: attachmentFile.type,
      });
    }

    // 1. Send confirmation email to client
    const clientEmailHtml = `
      <div style="font-family: Arial, sans-serif; font-size: 14px; color: #333; line-height: 1.6;">
        <div style="background-color: #f7f7f7; padding: 20px; border-bottom: 1px solid #eee;">
          <h1 style="font-size: 20px; color: #002366; margin: 0;">Support Request Received</h1>
        </div>
        <div style="padding: 20px;">
          <p>Dear Client,</p>
          <p>Thank> you for reaching out to us. We have received your support request and a dedicated support staff member will be in touch with you soon.</p>
          <p>Here is a copy of your message:</p>
          <blockquote style="border-left: 4px solid #002366; margin: 0 0 15px 0; padding: 10px 15px; background-color: #f0f0f0;">
            ${clientMessage}
          </blockquote>
          <p>We appreciate your patience as we review your request.</p>
          <p>Sincerely,</p>
          <p style="font-weight: bold; color: #002366;">The New TradeFx Services Team</p>
        </div>
        <div style="background-color: #f7f7f7; padding: 15px 20px; border-top: 1px solid #eee; font-size: 12px; color: #777;">
          <p style="margin: 0;">&copy; ${new Date().getFullYear()} New TradeFx Services. All rights reserved.</p>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"New TradeFx Services" <${smtpUser}>`, // Use SMTP_USER as the sender
      to: clientEmail,
      subject: 'Your Support Request has been Received',
      html: clientEmailHtml,
      attachments: attachments,
    });

    // 2. Send notification email to support team
    const supportEmailHtml = `
      <h1>New Support Request from ${clientEmail}</h1>
      <p>A new support request has been submitted:</p>
      <p><strong>Client Email:</strong> ${clientEmail}</p>
      <p><strong>Message:</strong></p>
      <blockquote>${clientMessage}</blockquote>
      <p>Please respond to the client promptly.</p>
    `;

    await transporter.sendMail({
      from: `"New Support System" <${smtpUser}>`, // Use SMTP_USER as the sender
      to: supportReceiverEmail,
      subject: `New Support Request from ${clientEmail}`,
      html: supportEmailHtml,
      attachments: attachments,
    });

    console.log('Support request and notification emails sent successfully.');

    return NextResponse.json({ message: 'Support request sent successfully' }, { status: 200 });

  } catch (error) {
    console.error('Error processing support request:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
