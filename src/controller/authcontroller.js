import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../config/db.js";

const getJwtSecret = () => {
    if (!process.env.JWT_SECRET) {
        const error = new Error("JWT_SECRET is not configured");
        error.statusCode = 500;
        throw error;
    }

    return process.env.JWT_SECRET;
};

const getRefreshSecret = () => {
    if (!process.env.JWT_REFRESH_SECRET) {
        const error = new Error("JWT_REFRESH_SECRET is not configured");
        error.statusCode = 500;
        throw error;
    }

    return process.env.JWT_REFRESH_SECRET;
};

const revokedRefreshTokens = new Set();

const signAccessToken = (user) => {
    return jwt.sign({ userId: user.id, email: user.email }, getJwtSecret(), {
        expiresIn: process.env.JWT_EXPIRES_IN || "15m",
    });
};

const signRefreshToken = (user) => {
    return jwt.sign({ userId: user.id }, getRefreshSecret(), {
        expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
    });
};

const buildAuthResponse = (user) => {
    const accessToken = signAccessToken(user);
    const refreshToken = signRefreshToken(user);

    return {
        tokenType: "Bearer",
        accessToken,
        refreshToken,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt,
        },
    };
};

export const register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            return res.status(409).json({ message: "email already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
            },
        });

        return res.status(201).json(buildAuthResponse(user));
    } catch (error) {
        return next(error);
    }
};

export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            return res.status(401).json({ message: "invalid credentials" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({ message: "invalid credentials" });
        }

        return res.status(200).json(buildAuthResponse(user));
    } catch (error) {
        return next(error);
    }
};

export const me = async (req, res) => {
    return res.status(200).json({ user: req.user });
};

export const refresh = async (req, res, next) => {
    try {
        const { refreshToken } = req.body;

        if (revokedRefreshTokens.has(refreshToken)) {
            return res.status(401).json({ message: "refresh token revoked" });
        }

        const decoded = jwt.verify(refreshToken, getRefreshSecret());

        const user = await prisma.user.findUnique({
            where: { id: decoded.userId },
        });

        if (!user) {
            return res.status(401).json({ message: "user not found" });
        }

        return res.status(200).json(buildAuthResponse(user));
    } catch (error) {
        if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
            return res.status(401).json({ message: "invalid or expired refresh token" });
        }

        return next(error);
    }
};

export const logout = async (req, res) => {
    const { refreshToken } = req.body;

    if (refreshToken) {
        revokedRefreshTokens.add(refreshToken);
    }

    return res.status(200).json({ message: "logged out" });
};