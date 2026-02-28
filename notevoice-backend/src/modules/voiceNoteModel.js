import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const VoiceNote = sequelize.define(
  "VoiceNote",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    audioUrl: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    transcription: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    tableName: "voice_notes",
    timestamps: true,
  },
);

export default VoiceNote;
