import url from "node:url";
import path from "node:path";

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";

import auth from "./src/auth.js";
import workout from "./src/workout.js";
import stats from "./src/stats.js";
import handleError from "./src/error.js";
import exercise from "./src/exercise.js";

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/testdb";

mongoose.connect(MONGO_URI).catch((error) => console.error(error));

const app = express();

app.use(express.urlencoded());
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:8000",
    credentials: true,
  }),
);

app.use("/api/auth", auth);
app.use("/api/workout", workout);
app.use("/api/exercise", exercise);
app.use("/api/stats", stats);

app.use(express.static(path.join(__dirname, "index")));

app.get("*path", (request, response) => {
  return response.sendFile(path.join(__dirname, "index", "index.html"));
});

app.use(handleError);

app.listen(PORT, () => console.log(`Backend server listening on port ${PORT}`));
