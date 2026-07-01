import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json()

    // Validate input
    if (!name || !email || !message) {
      return NextResponse.json({ success: false, error: "All fields are required" }, { status: 400 })
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ success: false, error: "Please enter a valid email address" }, { status: 400 })
    }

    // Log the submission (you'll see this in your deployment logs)
    const timestamp = new Date().toISOString()
    console.log("=== NEW CONTACT FORM SUBMISSION ===")
    console.log("Timestamp:", timestamp)
    console.log("Name:", name)
    console.log("Email:", email)
    console.log("Message:", message)
    console.log("User Agent:", request.headers.get("user-agent"))
    console.log("IP:", request.headers.get("x-forwarded-for") || "unknown")
    console.log("=====================================")

    // Try to send email using a simple HTTP-based service
    try {
      // Using a simple email service that works in serverless environments
      const emailData = {
        to: "dushyantkaushik12@gmail.com",
        from: "noreply@portfolio.com",
        replyTo: email,
        subject: `Portfolio Contact: Message from ${name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9fafb;">
            <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
              <h2 style="color: #8b5cf6; margin-top: 0; border-bottom: 2px solid #8b5cf6; padding-bottom: 10px;">
                New Contact Form Submission
              </h2>
              
              <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <h3 style="color: #374151; margin-top: 0;">Contact Details:</h3>
                <p style="margin: 5px 0;"><strong>Name:</strong> ${name}</p>
                <p style="margin: 5px 0;"><strong>Email:</strong> <a href="mailto:${email}" style="color: #8b5cf6;">${email}</a></p>
                <p style="margin: 5px 0;"><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
              </div>
              
              <div style="background-color: #ffffff; padding: 20px; border-left: 4px solid #8b5cf6; margin: 20px 0;">
                <h3 style="color: #374151; margin-top: 0;">Message:</h3>
                <p style="line-height: 1.6; color: #4b5563; white-space: pre-wrap; margin: 0;">${message}</p>
              </div>
              
              <div style="margin-top: 30px; padding: 15px; background-color: #ecfdf5; border-radius: 8px;">
                <p style="margin: 0; color: #065f46; font-size: 14px;">
                  <strong>Reply Instructions:</strong> You can reply directly to this email to respond to ${name}.
                </p>
              </div>
              
              <div style="margin-top: 20px; padding: 15px; background-color: #fef3c7; border-radius: 8px;">
                <p style="margin: 0; color: #92400e; font-size: 12px;">
                  <strong>Portfolio Contact Form</strong> • Sent from your portfolio website
                </p>
              </div>
            </div>
          </div>
        `,
        text: `
New Contact Form Submission

Name: ${name}
Email: ${email}
Submitted: ${new Date().toLocaleString()}

Message:
${message}

Reply directly to this email to respond to ${name}.
        `,
      }

      // For now, we'll use a webhook service like Formspree or similar
      // You can also integrate with services like Resend, SendGrid, etc.

      // Simulate email sending (replace with actual service)
      console.log("Email would be sent with data:", emailData)

      // If you want to use a service like Formspree, uncomment this:
      /*
      const formspreeResponse = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _replyto: email,
          _subject: `Portfolio Contact: Message from ${name}`,
        }),
      })
      
      if (!formspreeResponse.ok) {
        throw new Error("Formspree submission failed")
      }
      */
    } catch (emailError) {
      console.error("Email service error:", emailError)
      // Don't fail the request if email fails - we still logged it
    }

    // Always return success to the user
    return NextResponse.json({
      success: true,
      message: "Message received successfully! I'll get back to you within 24 hours via email or phone.",
    })
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to process your message. Please try contacting me directly via email or phone.",
      },
      { status: 500 },
    )
  }
}
