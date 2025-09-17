import { v2 as cloudinary } from "cloudinary";
import Notice from "../models/notice.js";
import fs from "fs";

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

export const createNotice = async (req, res) => {
  try {
    const { title, localities } = req.body;

    if (!title || !localities || !req.files || !req.files.imageFile) {
      return res.status(400).json({ message: "Title, localities and image are required" });
    }

    const imageFile = req.files.imageFile;

    // Ensure supported image type
    const supportedFiles = ["jpeg", "jpg", "png"];
    const fileType = imageFile.name.split(".").pop().toLowerCase();
    if (!supportedFiles.includes(fileType)) {
      return res.status(400).json({ message: "Only JPEG, JPG, PNG files are allowed" });
    }

    // Upload image to Cloudinary
    const result = await cloudinary.uploader.upload(imageFile.tempFilePath, {
      folder: "notices",
      resource_type: "image",
      public_id: imageFile.name.split(".")[0],
    });

    // Delete temp file after upload
    if (imageFile.tempFilePath) fs.unlinkSync(imageFile.tempFilePath);

    const newNotice = new Notice({
      title,
      localities: Array.isArray(localities) ? localities : [localities],
      imageUrl: result.secure_url, // store image URL
    });

    const savedNotice = await newNotice.save();

    res.status(201).json({
      success: true,
      message: "Notice created successfully",
      notice: savedNotice,
    });
  } catch (error) {
    console.error("Error creating notice:", error);
    res.status(500).json({
      success: false,
      message: "Server error while creating notice",
      error: error.message,
    });
  }
};

export const getNoticesByLocality = async (req, res) => {
  try {
    const { locality } = req.params;

    const notices = await Notice.find({ localities: locality });

    if (!notices || notices.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No notices found for locality: ${locality}`,
      });
    }

    res.json({
      success: true,
      notices,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching notices",
      error: error.message,
    });
  }
};
