import express from "express";
import dotenv from "dotenv";
import connectDb from "./configs/db.js";
dotenv.config({ path: "backend/.env" });

connectDb();
const app = express();
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} 👍🏽👍🏽`);
});
