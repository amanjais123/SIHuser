// controllers/complaintController.js
import Complaint from "../models/complaint.js";
import cloudinary from "cloudinary";
import mailSender from "../utils/mailsender.js";
import dotenv from "dotenv";
dotenv.config();

// Configure cloudinary
cloudinary.v2.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

function isFileTypeSupported(type, supportedTypes) {
  return supportedTypes.includes(type);
}

async function uploadFileToCloudinary(file, folder, quality) {
  const options = { folder, resource_type: "auto" };
  if (quality) options.quality = quality;
  return await cloudinary.v2.uploader.upload(file.tempFilePath, options);
}

function complaintEmailTemplate(name, subject) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; background: #ffffff; padding: 30px; border-radius: 10px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
      <h2 style="color: #4CAF50; text-align: center;">Complaint Registered Successfully!</h2>
      <p>Hi <b>${name}</b>,</p>
      <p>Your complaint regarding <b>${subject}</b> has been successfully registered. Our team will review it and get back to you soon.</p>
      <p>Thank you for reaching out!</p>
      <hr style="border-top: 1px solid #ddd;">
      <p style="text-align: center; font-size: 12px; color: #777;">Gorakhpur Development Authority</p>
    </div>
  `;
}

export const createComplaint = async (req, res) => {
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

    let imageUrl = null;

    // Handle file upload if present
    if (req.files?.image) {
      const uploadedImage = req.files.image;
      const supportedFiles = ["jpeg", "jpg", "png"];
      const fileType = uploadedImage.name.split(".").pop().toLowerCase();

      if (!isFileTypeSupported(fileType, supportedFiles)) {
        return res.status(400).json({
          success: false,
          message: "File format not supported",
        });
      }

      const uploadResponse = await uploadFileToCloudinary(uploadedImage, "complaints");
      imageUrl = uploadResponse.secure_url;
    }

    // Save complaint in DB
    const newComplaint = new Complaint({
      name,
      address,
      mobileNo,
      email,
      locality,
      subject,
      description,
      imageUrl,
    });

    const savedComplaint = await newComplaint.save();

    // Send confirmation email
    await mailSender(
      email,
      "Complaint Registered Successfully",
      complaintEmailTemplate(name, subject)
    );

    res.status(201).json({
      success: true,
      message: "Complaint registered successfully and email sent",
      complaint: savedComplaint,
    });
  } catch (error) {
    console.error("Error creating complaint:", error);
    res.status(500).json({
      success: false,
      message: "Server error while registering complaint",
      error: error.message,
    });
  }
};
