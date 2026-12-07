import mongoose from "mongoose";
import cors from "cors";
import express from "express";
import db from "./Kambaz/Database";
import UserRoutes from "./Kambaz/Users/routes";
import CourseRoutes from "./Kambaz/Courses/routes";
import Hello from "./Hello";
import Lab5 from "./Lab5/index";
import "dotenv/config";
import session from "express-session";

const CONNECTION_STRING = process.env.DATABASE_CONNECTION_STRING;

if (!CONNECTION_STRING) {
  throw new Error("DATABASE_CONNECTION_STRING is not configured");
}

console.log(
  `Connecting to ${CONNECTION_STRING.startsWith("mongodb+srv://") ? "MongoDB Atlas" : "MongoDB"}`
);

await mongoose.connect(CONNECTION_STRING);

const app = express();


app.use(cors({
  credentials: true,
  origin: process.env.CLIENT_URL || "http://localhost:3000",
}));

const sessionOptions = {
  secret: process.env.SESSION_SECRET || "kambaz",
  resave: false,
  saveUninitialized: false,
};

if (process.env.SERVER_ENV !== "development") {
  sessionOptions.proxy = true;
  sessionOptions.cookie = {
    sameSite: "none",
    secure: true,
  };
}

app.use(session(sessionOptions));
app.use(express.json());

UserRoutes(app);
CourseRoutes(app, db);
Lab5(app);
Hello(app);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
