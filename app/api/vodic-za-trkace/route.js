import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { writeClient } from "@/sanity/lib/writeClient";
import { sendMail } from "@/app/lib/mailjetClient";

const GUIDE_PDF_PATH = path.join(
  process.cwd(),
  "public/uputstvo/VODIČ ZA TRKAČE_6f6deaba-09f8-4f0f-9914-2e122c011935.pdf"
);

export async function POST(request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ error: "Email je obavezan" }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Nevalidan email format" },
        { status: 400 }
      );
    }

    try {
      await writeClient.create({
        _type: "subscriber",
        email,
        source: "vodic-za-trkace",
        createdAt: new Date().toISOString(),
      });
    } catch (sanityError) {
      console.error("Greška pri čuvanju prijave u Sanity:", sanityError);
    }

    const senderEmail = process.env.SITE_MAIL_SENDER || process.env.SMTP_USER;
    const adminEmail =
      process.env.CONTACT_EMAIL || process.env.SITE_MAIL_RECEIVER;

    const adminMail = {
      from: { Email: senderEmail, Name: "Patike za trčanje" },
      to: adminEmail,
      subject: "Nova prijava - Besplatan vodič za trkače",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #494179;">Nova prijava za vodič za trkače</h2>
          <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Datum:</strong> ${new Date().toLocaleString("sr-RS")}</p>
          </div>
        </div>
      `,
    };

    const guideBase64 = fs.readFileSync(GUIDE_PDF_PATH).toString("base64");

    const userMail = {
      from: { Email: senderEmail, Name: "Patike za trčanje" },
      to: email,
      subject: "Tvoj besplatan vodič za trkače je stigao!",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #494179; padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0;">Vodič za trkače</h1>
          </div>

          <div style="padding: 30px; background-color: #f9f9f9;">
            <h2 style="color: #494179;">✅ Vodič je u prilogu!</h2>
            <p style="font-size: 16px; line-height: 1.6;">
              Hvala što si preuzeo/la naš besplatan vodič za trkače. PDF se nalazi u prilogu ovog mejla.
            </p>

            <p style="font-size: 14px; color: #666;">
              Ako ga ne vidiš, proveri Spam / Junk / Promotions folder.
            </p>

            <p style="font-size: 16px; line-height: 1.6; margin-top: 30px;">
              Dok čekaš, zaprati nas na Instagramu:
              <a href="https://www.instagram.com/patikezatrcanje.rs/" style="color: #494179; font-weight: bold;">@patikezatrcanje.rs</a>
            </p>
          </div>

          <div style="background-color: #494179; padding: 20px; text-align: center;">
            <p style="color: white; margin: 0; font-size: 14px;">
              © ${new Date().getFullYear()} Patike za trčanje. Sva prava zadržana.
            </p>
          </div>
        </div>
      `,
      attachments: [
        {
          filename: "Vodic-za-trkace.pdf",
          contentType: "application/pdf",
          base64Content: guideBase64,
        },
      ],
    };

    await sendMail(adminMail);
    await sendMail(userMail);

    return NextResponse.json(
      { message: "Vodič je uspešno poslat" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Greška pri slanju vodiča:", error);
    return NextResponse.json(
      { error: "Greška pri slanju email-a. Molimo pokušajte ponovo." },
      { status: 500 }
    );
  }
}
