import express from "express";
import frontendRouter from "./frontend";
import backendRouter from "./backend";
import morgan from "morgan";
import cors from "cors";
import { idTokens, users } from "./data";
const app = express();
const port = 4578;

app.use(express.json());
app.use(morgan("dev"));
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: false,
  }),
);
app.get("/info", (req, res) => {
  res.status(200).json({
    idTokens: Array.from(idTokens.entries()),
    users: Array.from(users.entries()),
  });
});
app.use("/frontend", frontendRouter);
app.use("/backend", backendRouter);

app.listen(port, () => {
  console.log(`Auth service is running on port ${port}`);
});
