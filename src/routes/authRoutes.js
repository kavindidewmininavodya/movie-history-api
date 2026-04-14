import express from "express";
import { login, logout, me, refresh, register } from "../controller/authcontroller.js";
import { protect } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { authLimiter } from "../middleware/rateLimiters.js";
import {
	loginSchema,
	logoutSchema,
	refreshSchema,
	registerSchema,
} from "../validation/authValidation.js";

const router = express.Router();

router.post("/register", authLimiter, validateRequest(registerSchema), register);
router.post("/login", authLimiter, validateRequest(loginSchema), login);
router.post("/refresh", authLimiter, validateRequest(refreshSchema), refresh);
router.post("/logout", validateRequest(logoutSchema), logout);
router.get("/me", protect, me);

const registerMethodNotAllowed = (req, res) => {
	res.status(405).json({
		message: `Method ${req.method} not allowed on /auth/register. Use POST.`,
	});
};

router.get("/register", registerMethodNotAllowed);
router.put("/register", registerMethodNotAllowed);
router.patch("/register", registerMethodNotAllowed);
router.delete("/register", registerMethodNotAllowed);

export default router;