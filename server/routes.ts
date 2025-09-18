import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema } from "@shared/schema";
import { sendEmail } from "./services/email";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate the request body
      const validationResult = insertContactSubmissionSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          message: "Invalid form data", 
          errors: validationResult.error.errors 
        });
      }

      const submissionData = validationResult.data;

      // Store the submission
      const submission = await storage.createContactSubmission(submissionData);

      // Send notification email to company
      const companyNotification = await sendEmail({
        to: "hello@tahproperty.co.uk",
        from: "noreply@tahproperty.co.uk",
        subject: "New Contact Form Submission - TAP Property",
        text: `
New contact form submission received:

Name: ${submissionData.firstName} ${submissionData.lastName}
Email: ${submissionData.email}
Phone: ${submissionData.phone || 'Not provided'}
Property Type: ${submissionData.propertyType || 'Not specified'}

Message:
${submissionData.message}

Submission ID: ${submission.id}
Submitted at: ${submission.createdAt}
        `,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${submissionData.firstName} ${submissionData.lastName}</p>
          <p><strong>Email:</strong> ${submissionData.email}</p>
          <p><strong>Phone:</strong> ${submissionData.phone || 'Not provided'}</p>
          <p><strong>Property Type:</strong> ${submissionData.propertyType || 'Not specified'}</p>
          <p><strong>Message:</strong></p>
          <p>${submissionData.message}</p>
          <hr>
          <p><small>Submission ID: ${submission.id}<br>
          Submitted at: ${submission.createdAt}</small></p>
        `
      });

      // Send confirmation email to user
      const userConfirmation = await sendEmail({
        to: submissionData.email,
        from: "hello@tahproperty.co.uk",
        subject: "Thank you for contacting TAP Property",
        text: `
Dear ${submissionData.firstName},

Thank you for contacting TAP Property. We have received your message and will get back to you within 24 hours.

Our team will review your inquiry and provide you with a comprehensive response about our guaranteed rent services.

Best regards,
TAP Property Team

---
This is an automated confirmation. Please do not reply to this email.
        `,
        html: `
          <h2>Thank you for contacting TAP Property</h2>
          <p>Dear ${submissionData.firstName},</p>
          <p>Thank you for contacting TAP Property. We have received your message and will get back to you within 24 hours.</p>
          <p>Our team will review your inquiry and provide you with a comprehensive response about our guaranteed rent services.</p>
          <p>Best regards,<br>TAP Property Team</p>
          <hr>
          <p><small>This is an automated confirmation. Please do not reply to this email.</small></p>
        `
      });

      if (!companyNotification || !userConfirmation) {
        console.warn('Email sending failed, but submission was saved');
      }

      res.json({ 
        message: "Thank you for your message. We'll be in touch within 24 hours.",
        submissionId: submission.id 
      });

    } catch (error) {
      console.error('Contact form submission error:', error);
      res.status(500).json({ 
        message: "There was an error processing your submission. Please try again or contact us directly." 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
