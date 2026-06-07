import { Router } from "express";
import { insertLog } from "./logs.controller.js";

const router = Router();

router.post("/", insertLog); // Q7

export default router;
