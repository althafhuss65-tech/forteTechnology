import { Resend } from "resend";

function esc(str: string): string {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export async function sendEnquiryEmail(data: {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  recipientEmail: string;
  sitePhone?: string;
  siteEmail?: string;
}) {
  const footerPhone = data.sitePhone || "+91 9946976356 / +91 7899298718";
  const footerEmail = data.siteEmail || "info@fortetechnologies.co";

  const resend = new Resend(process.env.RESEND_API_KEY);
  const header = `<div style="background:#354B35;padding:24px 32px;"><h1 style="color:#fff;margin:0;font-size:20px;">`;
  const footer = `<div style="background:#f9fafb;padding:16px 32px;text-align:center;color:#9ca3af;font-size:13px;">Forte Technologies · ${esc(footerEmail)} · ${esc(footerPhone)}</div>`;
  const wrap = (inner: string) =>
    `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">${inner}${footer}</div>`;

  await Promise.all([
    resend.emails.send({
      from: "Forte Technologies <info@fortetechnologies.co>",
      to: data.recipientEmail,
      replyTo: data.email,
      subject: `New Enquiry: ${data.subject || "Website Contact Form"} - ${data.name}`,
      html: wrap(`
        ${header}New Enquiry - Forte Technologies</h1></div>
        <div style="padding:32px;">
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px 0;color:#6b7280;width:120px;">Name</td><td style="padding:8px 0;font-weight:600;">${esc(data.name)}</td></tr>
            <tr><td style="padding:8px 0;color:#6b7280;">Email</td><td style="padding:8px 0;"><a href="mailto:${esc(data.email)}">${esc(data.email)}</a></td></tr>
            ${data.phone ? `<tr><td style="padding:8px 0;color:#6b7280;">Phone</td><td style="padding:8px 0;">${esc(data.phone)}</td></tr>` : ""}
            ${data.subject ? `<tr><td style="padding:8px 0;color:#6b7280;">Subject</td><td style="padding:8px 0;">${esc(data.subject)}</td></tr>` : ""}
          </table>
          <hr style="border:none;border-top:1px solid #e5e7eb;margin:24px 0;" />
          <p style="color:#6b7280;margin:0 0 8px;">Message</p>
          <p style="margin:0;line-height:1.6;white-space:pre-wrap;">${esc(data.message)}</p>
        </div>
      `),
    }),
    resend.emails.send({
      from: "Forte Technologies <info@fortetechnologies.co>",
      to: data.email,
      subject: `Thank you for your enquiry - Forte Technologies`,
      html: wrap(`
        ${header}Thank You for Reaching Out!</h1></div>
        <div style="padding:32px;">
          <p style="margin:0 0 16px;">Hi ${esc(data.name)},</p>
          <p style="margin:0 0 16px;">Thank you for contacting Forte Technologies. We have received your enquiry and our team will get back to you within 1–2 business days.</p>
          ${data.subject ? `<p style="margin:0 0 16px;color:#6b7280;">Your enquiry: <strong>${esc(data.subject)}</strong></p>` : ""}
          <p style="margin:0;">In the meantime, feel free to call us at <a href="tel:${esc(footerPhone)}">${esc(footerPhone)}</a> or email us at <a href="mailto:${esc(footerEmail)}">${esc(footerEmail)}</a>.</p>
        </div>
      `),
    }),
  ]);
}
