import { insertLogModel } from "./logs.model.js";

// Q7 — POST /logs
export const insertLog = async (req, res, next) => {
  try {
    const result = await insertLogModel(req.body);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};
