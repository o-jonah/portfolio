"use server"

export async function sendContactEmail(formData: FormData) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const message = formData.get("message") as string

  // Validate inputs
  if (!name || !email || !message) {
    return { success: false, error: "All fields are required" }
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return { success: false, error: "Invalid email address" }
  }

  try {
    // In a real application, you would integrate with an email service like:
    // - Resend (https://resend.com)
    // - SendGrid
    // - AWS SES
    // - Nodemailer with SMTP

    // For demonstration, we'll simulate sending an email
    console.log("[v0] Contact form submission:", { name, email, message })

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // In production, you would do something like:
    // await resend.emails.send({
    //   from: 'portfolio@yourdomain.com',
    //   to: 'your.email@example.com',
    //   subject: `New contact from ${name}`,
    //   html: `<p><strong>From:</strong> ${name} (${email})</p><p><strong>Message:</strong></p><p>${message}</p>`
    // })

    return { success: true, message: "Message sent successfully!" }
  } catch (error) {
    console.error("[v0] Error sending email:", error)
    return { success: false, error: "Failed to send message. Please try again." }
  }
}
