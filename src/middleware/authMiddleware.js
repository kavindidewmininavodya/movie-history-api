import jwt from "jsonwebtoken";
import { prisma } from "../config/db.js";

const getJwtSecret = () => {
  if (!process.env.JWT_SECRET) {
    return null;
  }

  return process.env.JWT_SECRET;
};

export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "authorization token missing" });
    }

    const jwtSecret = getJwtSecret();

    if (!jwtSecret) {
      return res.status(500).json({ message: "JWT_SECRET is not configured" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, jwtSecret);

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    });

    if (!user) {
      return res.status(401).json({ message: "user not found" });
    }

    req.user = user;
    return next();
  } catch {
    return res.status(401).json({ message: "invalid or expired token" });
  }
};
