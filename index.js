import express from "express";
import "dotenv/config";
import bootstrap from "./src/bootstrap.js";

const app = express();
app.use(express.json());

bootstrap(app);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () =>
  console.log(`🚀 ass8 running on http://localhost:${PORT}`)
);
