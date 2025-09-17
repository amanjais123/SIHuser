// controllers/feedbackController.js
import Feedback from "../models/feedback.js";
import mailSender from "../utils/mailsender.js"; 

// Email Template for Feedback
function feedbackEmailTemplate(name, subject) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; background: #ffffff; padding: 30px; border-radius: 10px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
      <h2 style="color: #2196F3; text-align: center;">Feedback Submitted Successfully!</h2>
      <p>Hi <b>${name}</b>,</p>
      <p>Thank you for sharing your feedback on <b>${subject}</b>. Your input helps us improve our services and address concerns effectively.</p>
      <p>We value your time and effort in reaching out to us.</p>
      <hr style="border-top: 1px solid #ddd;">
      <p style="text-align: center; font-size: 12px; color: #777;">Gorakhpur Development Authority</p>
    </div>
  `;
}

export const createFeedback = async (req, res) => {
  try {
    const {
      name,
      address,
      mobileNo,
      email,
      locality,
      subject,
      description,
    } = req.body;

    if (!name || !address || !mobileNo || !email || !locality || !subject || !description) {
      return res.status(400).json({ message: "All required fields must be filled" });
    }

    // Save feedback in DB
    const newFeedback = new Feedback({
      name,
      address,
      mobileNo,
      email,
      locality,
      subject,
      description,
    });

    const savedFeedback = await newFeedback.save();

    await mailSender(
      email,
      "Feedback Submitted Successfully",
      feedbackEmailTemplate(name, subject)
    );

    res.status(201).json({
      success: true,
      message: "Feedback submitted successfully and confirmation email sent",
      feedback: savedFeedback,
    });
  } catch (error) {
    console.error("Error creating feedback:", error);
    res.status(500).json({
      success: false,
      message: "Server error while submitting feedback",
      error: error.message,
    });
  }
};
