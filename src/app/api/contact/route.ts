import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(req: NextRequest) {
  const { name, email, message } = await req.json()

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'All fields are required.' }, { status: 400 })
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.SMTP_EMAIL,
      pass: process.env.SMTP_APP_PASSWORD,
    },
  })

  await transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.SMTP_EMAIL}>`,
    to: process.env.SMTP_EMAIL,
    replyTo: email,
    subject: `Portfolio message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    html: `
      <div style="font-family:monospace;background:#0a0a0a;color:#fff;padding:24px;border-radius:8px;">
        <h2 style="color:#00ff88;margin-bottom:16px;">New Portfolio Contact</h2>
        <p><strong style="color:#00ff88;">Name:</strong> ${name}</p>
        <p><strong style="color:#00ff88;">Email:</strong> ${email}</p>
        <hr style="border-color:#1e1e1e;margin:16px 0;" />
        <p><strong style="color:#00ff88;">Message:</strong></p>
        <p style="color:#ccc;line-height:1.6;">${message.replace(/\n/g, '<br/>')}</p>
      </div>
    `,
  })

  return NextResponse.json({ success: true })
}
