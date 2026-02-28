import fs from "fs";
import VoiceNote from "../modules/voiceNoteModel.js";
import { speechToText } from "../services/stt.service.js";

// CREATE / UPLOAD
export const addVoiceNote = async (req, res) => {
  try {
    const file = req.file;
    const title = req.body.title || "Sans titre";

    // transcription
    const text = await speechToText(file.path);

    // save DB
    const note = await VoiceNote.create({
      title,
      audioUrl: file.path,
      transcription: text,
    });

    res.status(201).json({
      success: true,
      data: note,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
};

// READ ALL
export const listVoiceNotes = async (req, res) => {
  try {
    const notes = await VoiceNote.findAll({
      order: [["createdAt", "DESC"]],
    });
    res.json(notes);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// READ ONE by ID
export const getVoiceNote = async (req, res) => {
  try {
    const { id } = req.params;
    const note = await VoiceNote.findByPk(id);

    if (!note) {
      return res.status(404).json({ error: "Voice note not found" });
    }

    res.json(note);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// UPDATE a note (optionnel : changer titre ou re-upload audio)
export const updateVoiceNote = async (req, res) => {
  try {
    const { id } = req.params;
    const note = await VoiceNote.findByPk(id);

    if (!note) return res.status(404).json({ error: "Voice note not found" });

    // si un nouveau fichier audio est envoyé
    if (req.file) {
      // supprimer ancien fichier
      if (fs.existsSync(note.audioUrl)) fs.unlinkSync(note.audioUrl);

      // transcription du nouveau fichier
      const text = await speechToText(req.file.path);
      note.audioUrl = req.file.path;
      note.transcription = text;
    }

    // update titre si fourni
    if (req.body.title) note.title = req.body.title;

    await note.save();

    res.json({
      success: true,
      data: note,
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// DELETE
export const removeVoiceNote = async (req, res) => {
  try {
    const { id } = req.params;
    const note = await VoiceNote.findByPk(id);

    if (!note) return res.status(404).json({ error: "Voice note not found" });

    // supprimer fichier audio
    if (fs.existsSync(note.audioUrl)) fs.unlinkSync(note.audioUrl);

    await note.destroy();

    res.json({ success: true, message: "Voice note deleted" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
