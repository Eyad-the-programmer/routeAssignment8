import { runMongosh } from "../../DB/db.js";

export const insertOneBookModel = (book) =>
  runMongosh(`db.books.insertOne(${JSON.stringify(book)})`);

export const insertManyBooksModel = (books) =>
  runMongosh(`db.books.insertMany(${JSON.stringify(books)})`);

export const updateBookYearModel = (title, year) =>
  runMongosh(`db.books.updateOne({ title: "${title}" }, { $set: { year: ${year} } })`);

export const findBookByTitleModel = (title) =>
  runMongosh(`db.books.findOne({ title: "${title}" })`);

export const findBooksByYearRangeModel = (from, to) =>
  runMongosh(`db.books.find({ year: { $gte: ${from}, $lte: ${to} } }).toArray()`);

export const findBooksByGenreModel = (genre) =>
  runMongosh(`db.books.find({ genres: "${genre}" }).toArray()`);

export const findBooksSkipLimitModel = () =>
  runMongosh(`db.books.find().sort({ year: -1 }).skip(2).limit(3).toArray()`);

export const findBooksIntegerYearModel = () =>
  runMongosh(`db.books.find({ year: { $type: "int" } }).toArray()`);

export const findBooksExcludeGenresModel = () =>
  runMongosh(`db.books.find({ genres: { $nin: ["Horror", "Science Fiction"] } }).toArray()`);

export const deleteBooksBefore = (year) =>
  runMongosh(`db.books.deleteMany({ year: { $lt: ${year} } })`);

export const aggregate1Model = () =>
  runMongosh(`db.books.aggregate([
    { $match: { year: { $gt: 2000 } } },
    { $sort: { year: -1 } }
  ]).toArray()`);

export const aggregate2Model = () =>
  runMongosh(`db.books.aggregate([
    { $match: { year: { $gt: 2000 } } },
    { $project: { _id: 0, title: 1, author: 1, year: 1 } }
  ]).toArray()`);

export const aggregate3Model = () =>
  runMongosh(`db.books.aggregate([
    { $unwind: "$genres" },
    { $project: { _id: 0, title: 1, genres: 1 } }
  ]).toArray()`);

export const aggregate4Model = () =>
  runMongosh(`db.logs.aggregate([
    {
      $lookup: {
        from: "books",
        localField: "book_id",
        foreignField: "_id",
        as: "book_details"
      }
    },
    {
      $project: {
        _id: 0,
        action: 1,
        "book_details.title": 1,
        "book_details.author": 1,
        "book_details.year": 1
      }
    }
  ]).toArray()`);
