import dotenv from "dotenv";

import express from "express";
import { Bootstrap } from "./app.controller.js";
dotenv.config();
const app = express();
const port = process.env.PORT || 5000;


await Bootstrap(app, express)


console.log(
  "Cloudinary:",
  process.env.CLOUDINARY_CLOUD_NAME
);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
