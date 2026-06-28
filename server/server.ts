console.log("SERVER BUILD 999");
import express from "express";
import dotenv from "dotenv";

dotenv.config();

import app from "./src/app";
import { connectDB } from "./src/config/db";

const port =
  process.env.PORT || 5000;

connectDB();

app.listen(port, () => {
  console.log(
    `🤖: server started at : http://localhost:${port}`
  );
});