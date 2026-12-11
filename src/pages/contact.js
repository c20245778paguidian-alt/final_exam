import { Resend } from "resend";
import { RESEND_API_KEY, CONTACT_TO_EMAIL } from "astro:env/server";

export const prerender = false;

function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
    })[character]);
}

function createContactEmailHtml(name, email, message) {
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message);
    const replyUrl = `mailto:${encodeURIComponent(email)}`;

    return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:32px 12px;background-color:#edf1f4;font-family:Arial,Helvetica,sans-serif;color:#142332;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:620px;margin:0 auto;">
      <tr>
        <td         style="padding:0 0 14px;color:#516575;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">Dapitan City &nbsp; / &nbsp; Tourism Desk</td>
      </tr>
      <tr>
        <td style="padding:32px 30px 28px;border-radius:18px 18px 0 0;background-color:#102639;background-image:linear-gradient(125deg,#102639,#173b50);">
          <table role="presentation" cellspacing="0" cellpadding="0" border="0">
            <tr>
              <td style="padding:7px 11px;border:1px solid #426172;border-radius:999px;color:#c2e9ed;font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;">A new note has arrived</td>
            </tr>
          </table>
          <h1 style="margin:22px 0 8px;color:#ffffff;font-size:30px;line-height:1.15;">Someone reached out.</h1>
          <p style="margin:0;color:#c1d0d8;font-size:14px;line-height:1.6;">A new message is waiting in your inbox.</p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:24px;">
            <tr>
              <td style="height:3px;border-radius:3px;background-color:#f1a45b;background-image:linear-gradient(90deg,#f1a45b,#70d0c4);font-size:0;line-height:0;">&nbsp;</td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:28px 30px 30px;border:1px solid #dce3e7;border-top:0;border-radius:0 0 18px 18px;background-color:#ffffff;">
          <p style="margin:0 0 6px;color:#738493;font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;">From</p>
          <p style="margin:0;color:#142332;font-size:20px;line-height:1.4;font-weight:700;">${safeName}</p>
          <p style="margin:4px 0 24px;font-size:14px;line-height:1.5;"><a href="${replyUrl}" style="color:#177c83;text-decoration:underline;">${safeEmail}</a></p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
            <tr>
              <td style="padding:19px 20px;border-left:3px solid #f1a45b;border-radius:0 10px 10px 0;background-color:#f5f7f6;color:#293d49;font-size:15px;line-height:1.75;white-space:pre-wrap;overflow-wrap:anywhere;">${safeMessage}</td>
            </tr>
          </table>
          <p style="margin:26px 0 0;">
            <a href="${replyUrl}" style="display:inline-block;padding:12px 20px;border-radius:7px;background-color:#177c83;color:#ffffff;font-size:13px;font-weight:700;text-decoration:none;">Reply to ${safeName} &rarr;</a>
          </p>
          <p style="margin:26px 0 0;padding-top:16px;border-top:1px solid #e8edef;color:#87949c;font-size:11px;line-height:1.5;">Sent securely from the contact form on your portfolio.</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export async function POST({ request, redirect }) {
    const formData = await request.formData();

    if (formData.get("website")) {
        return redirect("/thanks", 303);
    }

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const topic = String(formData.get("topic") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const validTopics = new Set(["landmarks", "events", "transport", "other"]);

    if (
        !name ||
        !emailLooksValid ||
        !validTopics.has(topic) ||
        !message ||
        name.length > 100 ||
        topic.length > 30 ||
        message.length > 2000
    ) {
        return redirect("/error", 303);
    }

    if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
        console.error("Missing RESEND_API_KEY or CONTACT_TO_EMAIL");
        return redirect("/error", 303);
    }

    const resend = new Resend(RESEND_API_KEY);
    const { error } = await resend.emails.send({
        from: "Website Contact <onboarding@resend.dev>",
        to: CONTACT_TO_EMAIL,
        replyTo: email,
        subject: `Dapitan tourism inquiry: ${topic}`,
        text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
        html: createContactEmailHtml(name, email, message),
    });

    if (error) {
        console.error(error);
        return redirect("/error", 303);
    }

    return redirect("/thanks", 303);
}