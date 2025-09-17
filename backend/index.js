import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import admin from "firebase-admin";
import connectDB from "./config/dbConnect.js";
import complaintRoutes from "./routes/complaint.js";
import serviceAccount from "./serviceAccountKey.json" with { type: "json" };
import feedbackRoutes from "./routes/feedback.js";
import noticeRoutes from "./routes/notice.js" ;

import fileUpload from "express-fileupload";

dotenv.config();

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});
connectDB();

const app = express();
app.use(cors());
app.use(express.urlencoded({ extended: true }));

// for file uploads
app.use(
  fileUpload({
    useTempFiles: true, // store files in temp folder
    tempFileDir: "/tmp/", 
    createParentPath: true
  })
);
app.use(express.json());

app.use("/api/notices", noticeRoutes);
app.use("/api", complaintRoutes);
app.use("/api", feedbackRoutes);
app.post("/verify", async (req, res) => {
  const { token } = req.body;
  try {
    const decoded = await admin.auth().verifyIdToken(token);
    res.json({ message: "Token verified", uid: decoded.uid, email: decoded.email });
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
