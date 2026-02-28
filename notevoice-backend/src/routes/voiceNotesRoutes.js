import express from "express";
import multer from "multer";
import {
    addVoiceNote,
    getVoiceNote,
    listVoiceNotes,
    removeVoiceNote,
    updateVoiceNote,
} from "../controller/voice.controller.js";

const router = express.Router();

// Multer storage pour nom unique
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// ------------------ ROUTES ------------------

// CREATE / UPLOAD
router.post("/voice-notes", upload.single("audio"), addVoiceNote);

// READ ALL
router.get("/voice-notes", listVoiceNotes);

// READ ONE by ID
router.get("/voice-notes/:id", getVoiceNote);

// UPDATE (titre ou audio)
router.put("/voice-notes/:id", upload.single("audio"), updateVoiceNote);

// DELETE
router.delete("/voice-notes/:id", removeVoiceNote);

export default router;
