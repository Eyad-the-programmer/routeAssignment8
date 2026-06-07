import { runMongosh } from "../../DB/db.js";

export const insertLogModel = (log) =>
  runMongosh(`db.logs.insertOne(${JSON.stringify(log)})`);
