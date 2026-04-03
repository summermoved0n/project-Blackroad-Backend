import express from "express";

import { getUsers } from "../controllers/authController.js";

const authRouter = express.Router();

// authRouter.post("/register", createUser);

// authRouter.post("/login", signInUser);

authRouter.get("/", getUsers);

export default authRouter;
