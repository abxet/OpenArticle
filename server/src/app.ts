import express from "express";
import cors from "cors";
import router from "./routes/index";
import { auth } from "./shared/middleware/auth.middleware";
import globalErrorHandle from "./shared/middleware/error.middleware";

const app = express();

app.use(cors());

app.use(express.json());

//test route
app.get("/test", auth, (_, res) => {
  res.json({
    message: "API Running"
  });
});

app.use('/api', router);
app.use(globalErrorHandle);

export default app;