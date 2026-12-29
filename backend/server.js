import express from "express";
import dotenv from "dotenv";
import connectDb from "./configs/db.js";
import courseRoute from "./routes/course.routes.js";
import userRoute from "./routes/user.routes.js";
import { v2 as cloudinary } from "cloudinary";
import fileUpload from "express-fileupload";
dotenv.config({ path: "backend/.env" });

connectDb();
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp",
  }),
);
// cloudinary
cloudinary.config({
  cloud_name: process.env.cloud_name,
  api_key: process.env.api_key,
  api_secret: process.env.api_secret,
});

app.use("/api/v1/course", courseRoute);
app.use("/api/v1/user", userRoute);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} 👍🏽👍🏽`);
});
