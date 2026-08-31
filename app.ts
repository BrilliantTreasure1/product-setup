import express, { NextFunction, Request, Response } from "express";
import rateLimit from "express-rate-limit";
import { registerController , loginController } from "./container/user.container";
import { authMiddleware } from "./middleware/auth";
import { errorHandler } from "./middleware/error-handler";


const app = express();

app.use(express.json({ limit: "1mb" }));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: "Too many requests" },
});

app.post("/register", authLimiter, registerController.register);
app.post("/login", authLimiter, loginController.login);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});