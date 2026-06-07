import { Router } from "express";
import {
  insertOneBook,
  insertManyBooks,
  updateBookYear,
  findBookByTitle,
  findBooksByYearRange,
  findBooksByGenre,
  findBooksSkipLimit,
  findBooksIntegerYear,
  findBooksExcludeGenres,
  deleteBooksBeforeYear,
  aggregate1,
  aggregate2,
  aggregate3,
  aggregate4,
} from "./books.controller.js";

const router = Router();

router.post("/", insertOneBook);                   // Q5
router.post("/batch", insertManyBooks);            // Q6
router.patch("/:title", updateBookYear);           // Q8
router.get("/title", findBookByTitle);             // Q9
router.get("/year", findBooksByYearRange);         // Q10
router.get("/genre", findBooksByGenre);            // Q11
router.get("/skip-limit", findBooksSkipLimit);     // Q12
router.get("/year-integer", findBooksIntegerYear); // Q13
router.get("/exclude-genres", findBooksExcludeGenres); // Q14
router.delete("/before-year", deleteBooksBeforeYear);  // Q15
router.get("/aggregate1", aggregate1);             // Q16
router.get("/aggregate2", aggregate2);             // Q17
router.get("/aggregate3", aggregate3);             // Q18
router.get("/aggregate4", aggregate4);             // Q19

export default router;
