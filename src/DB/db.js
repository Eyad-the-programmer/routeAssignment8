import { exec } from "child_process";
import "dotenv/config";

const DB_NAME = process.env.DB_NAME || "assignment8";
const MONGOSH_URI = `mongodb://localhost:27017/${DB_NAME}`;

export const runMongosh = (jsCommand) => {
  return new Promise((resolve, reject) => {
    const cmd = `mongosh "${MONGOSH_URI}" --quiet --eval "EJSON.stringify(${jsCommand})"`;
    exec(cmd, (error, stdout, stderr) => {
      if (error) return reject(new Error(stderr || error.message));
      try {
        resolve(JSON.parse(stdout.trim()));
      } catch {
        resolve(stdout.trim());
      }
    });
  });
};
