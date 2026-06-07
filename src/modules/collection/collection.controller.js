import {
  createBooksCollectionModel,
  createAuthorsCollectionModel,
  createLogsCappedCollectionModel,
  createBooksIndexModel,
} from "./collection.model.js";

// Q1 — POST /collection/books
export const createBooksCollection = async (req, res, next) => {
  try {
    const result = await createBooksCollectionModel();
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

// Q2 — POST /collection/authors
export const createAuthorsCollection = async (req, res, next) => {
  try {
    const result = await createAuthorsCollectionModel();
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

// Q3 — POST /collection/logs/capped
export const createLogsCappedCollection = async (req, res, next) => {
  try {
    const result = await createLogsCappedCollectionModel();
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

// Q4 — POST /collection/books/index
export const createBooksIndex = async (req, res, next) => {
  try {
    const result = await createBooksIndexModel();
    res.status(201).json({ indexName: result });
  } catch (err) {
    next(err);
  }
};
