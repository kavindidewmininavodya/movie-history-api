import { z } from "zod";

const registerBody = z.object({
  name: z.string().trim().min(2, "name must be at least 2 characters"),
  email: z.email("valid email is required").transform((value) => value.toLowerCase()),
  password: z.string().min(6, "password must be at least 6 characters"),
});

const loginBody = z.object({
  email: z.email("valid email is required").transform((value) => value.toLowerCase()),
  password: z.string().min(1, "password is required"),
});

const refreshBody = z.object({
  refreshToken: z.string().min(1, "refreshToken is required"),
});

const logoutBody = z.object({
  refreshToken: z.string().min(1, "refreshToken is required").optional(),
});

export const registerSchema = z.object({
  body: registerBody,
  params: z.object({}),
  query: z.object({}),
});

export const loginSchema = z.object({
  body: loginBody,
  params: z.object({}),
  query: z.object({}),
});

export const refreshSchema = z.object({
  body: refreshBody,
  params: z.object({}),
  query: z.object({}),
});

export const logoutSchema = z.object({
  body: logoutBody,
  params: z.object({}),
  query: z.object({}),
});
