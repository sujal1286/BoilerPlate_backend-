import { Router } from "express";
import { getUsers, createUser, loginUser } from "@controllers/user";
import { validate } from "@middleware/validate";
import { createUserSchema, loginUserSchema } from "@controllers/user/validator";
import { auth } from "@middleware/auth";
import { logoutUser } from "@controllers/user";

const router = Router();

router.post("/register", validate(createUserSchema), createUser);
router.post("/login", validate(loginUserSchema), loginUser);
router.post("/logout", logoutUser);

router.get("/", auth, getUsers);

export default router;
