import {
  insertOneBookModel,
  insertManyBooksModel,
  updateBookYearModel,
  findBookByTitleModel,
  findBooksByYearRangeModel,
  findBooksByGenreModel,
  findBooksSkipLimitModel,
  findBooksIntegerYearModel,
  findBooksExcludeGenresModel,
  deleteBooksBefore,
  aggregate1Model,
  aggregate2Model,
  aggregate3Model,
  aggregate4Model,
} from "./books.model.js";

// Q5 — POST /books
export const insertOneBook = async (req, res, next) => {
  try {
    const result = await insertOneBookModel(req.body);
    res.status(201).json(result);
  } catch (err) { next(err); }
};

// Q6 — POST /books/batch
export const insertManyBooks = async (req, res, next) => {
  try {
    const result = await insertManyBooksModel(req.body);
    res.status(201).json(result);
  } catch (err) { next(err); }
};

// Q8 — PATCH /books/:title
export const updateBookYear = async (req, res, next) => {
  try {
    const result = await updateBookYearModel(req.params.title, req.body.year);
    res.json(result);
  } catch (err) { next(err); }
};

// Q9 — GET /books/title?title=...
export const findBookByTitle = async (req, res, next) => {
  try {
    const result = await findBookByTitleModel(req.query.title);
    res.json(result);
  } catch (err) { next(err); }
};

// Q10 — GET /books/year?from=1990&to=2010
export const findBooksByYearRange = async (req, res, next) => {
  try {
    const result = await findBooksByYearRangeModel(
      parseInt(req.query.from),
      parseInt(req.query.to)
    );
    res.json(result);
  } catch (err) { next(err); }
};

// Q11 — GET /books/genre?genre=...
export const findBooksByGenre = async (req, res, next) => {
  try {
    const result = await findBooksByGenreModel(req.query.genre);
    res.json(result);
  } catch (err) { next(err); }
};

// Q12 — GET /books/skip-limit
export const findBooksSkipLimit = async (req, res, next) => {
  try {
    const result = await findBooksSkipLimitModel();
    res.json(result);
  } catch (err) { next(err); }
};

// Q13 — GET /books/year-integer
export const findBooksIntegerYear = async (req, res, next) => {
  try {
    const result = await findBooksIntegerYearModel();
    res.json(result);
  } catch (err) { next(err); }
};

// Q14 — GET /books/exclude-genres
export const findBooksExcludeGenres = async (req, res, next) => {
  try {
    const result = await findBooksExcludeGenresModel();
    res.json(result);
  } catch (err) { next(err); }
};

// Q15 — DELETE /books/before-year?year=2000
export const deleteBooksBeforeYear = async (req, res, next) => {
  try {
    const result = await deleteBooksBefore(parseInt(req.query.year));
    res.json(result);
  } catch (err) { next(err); }
};

// Q16 — GET /books/aggregate1
export const aggregate1 = async (req, res, next) => {
  try {
    const result = await aggregate1Model();
    res.json(result);
  } catch (err) { next(err); }
};

// Q17 — GET /books/aggregate2
export const aggregate2 = async (req, res, next) => {
  try {
    const result = await aggregate2Model();
    res.json(result);
  } catch (err) { next(err); }
};

// Q18 — GET /books/aggregate3
export const aggregate3 = async (req, res, next) => {
  try {
    const result = await aggregate3Model();
    res.json(result);
  } catch (err) { next(err); }
};

// Q19 — GET /books/aggregate4
export const aggregate4 = async (req, res, next) => {
  try {
    const result = await aggregate4Model();
    res.json(result);
  } catch (err) { next(err); }
};
