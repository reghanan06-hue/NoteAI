import { exec } from "child_process";

export const speechToText = (audioPath) => {
  return new Promise((resolve, reject) => {
    exec(`./whisper ${audioPath} --model base --language fr`, (err, stdout) => {
      if (err) reject(err);
      resolve(stdout.trim()); // texte transcrit
    });
  });
};
