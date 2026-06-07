import { Router } from "express";
import {
  createBooksCollection,
  createAuthorsCollection,
  createLogsCappedCollection,
  createBooksIndex,
} from "./collection.controller.js";

const router = Router();

router.post("/books", createBooksCollection);         // Q1
router.post("/authors", createAuthorsCollection);     // Q2
router.post("/logs/capped", createLogsCappedCollection); // Q3
router.post("/books/index", createBooksIndex);        // Q4

export default router;
