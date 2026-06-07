import { runMongosh } from "../../DB/db.js";

export const createBooksCollectionModel = () =>
  runMongosh(`db.createCollection("books", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["title"],
        properties: {
          title: {
            bsonType: "string",
            minLength: 1,
            description: "title is required and must be a non-empty string"
          }
        }
      }
    }
  })`);

export const createAuthorsCollectionModel = () =>
  runMongosh(`db.authors.insertOne({ name: "Author1", nationality: "British" })`);

export const createLogsCappedCollectionModel = () =>
  runMongosh(`db.createCollection("logs", { capped: true, size: 1048576 })`);

export const createBooksIndexModel = () =>
  runMongosh(`db.books.createIndex({ title: 1 })`);
