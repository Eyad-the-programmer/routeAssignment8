import collectionRoutes from "./modules/collection/collection.routes.js";
import booksRoutes from "./modules/books/books.routes.js";
import logsRoutes from "./modules/logs/logs.routes.js";
import errorHandler from "./middlewares/errorHandler.js";

const bootstrap = (app) => {
  app.use("/collection", collectionRoutes);
  app.use("/books", booksRoutes);
  app.use("/logs", logsRoutes);

  // Global error handler — must be registered last
  app.use(errorHandler);
};

export default bootstrap;
