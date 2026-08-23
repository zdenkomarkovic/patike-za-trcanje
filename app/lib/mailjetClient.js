import Mailjet from "node-mailjet";

export const mailjet = Mailjet.apiConnect(
  process.env.MAILJET_API_KEY,
  process.env.MAILJET_SECRET_KEY
);

export async function sendMail({ from, to, subject, html, attachments }) {
  return mailjet.post("send", { version: "v3.1" }).request({
    Messages: [
      {
        From: from,
        To: [{ Email: to }],
        Subject: subject,
        HTMLPart: html,
        ...(attachments && attachments.length
          ? {
              Attachments: attachments.map((a) => ({
                ContentType: a.contentType,
                Filename: a.filename,
                Base64Content: a.base64Content,
              })),
            }
          : {}),
      },
    ],
  });
}
