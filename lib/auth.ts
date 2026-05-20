import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const SESSION_COOKIE_NAME = "session";
const SESSION_MAX_AGE = 60 * 60;
const JWT_SECRET = process.env.JWT_SECRET ?? "local-dev-secret-change-me";

const hardcodedUser = {
  id: "user-1",
  name: "Admin User",
  email: "admin@example.com",
  password: "password123",
  role: "admin",
};

type SessionPayload = {
  sub: string;
  name: string;
  email: string;
  role: string;
  exp: number;
};

export type Session = Omit<SessionPayload, "exp">;

function base64UrlEncode(value: string) {
  return Buffer.from(value).toString("base64url");
}

function base64UrlDecode(value: string) {
  return Buffer.from(value, "base64url").toString("utf8");
}

function sign(value: string) {
  return createHmac("sha256", JWT_SECRET).update(value).digest("base64url");
}

function createToken(payload: SessionPayload) {
  const header = base64UrlEncode(
    JSON.stringify({ alg: "HS256", typ: "JWT" }),
  );
  const body = base64UrlEncode(JSON.stringify(payload));
  const signature = sign(`${header}.${body}`);

  return `${header}.${body}.${signature}`;
}

function verifyToken(token: string): Session | null {
  const [header, body, signature] = token.split(".");

  if (!header || !body || !signature) {
    return null;
  }

  const expectedSignature = sign(`${header}.${body}`);
  const received = Buffer.from(signature);
  const expected = Buffer.from(expectedSignature);

  if (
    received.length !== expected.length ||
    !timingSafeEqual(received, expected)
  ) {
    return null;
  }

  const payload = JSON.parse(base64UrlDecode(body)) as SessionPayload;

  if (payload.exp < Math.floor(Date.now() / 1000)) {
    return null;
  }

  return {
    sub: payload.sub,
    name: payload.name,
    email: payload.email,
    role: payload.role,
  };
}

export function validateCredentials(email: string, password: string) {
  if (email !== hardcodedUser.email || password !== hardcodedUser.password) {
    return null;
  }

  return hardcodedUser;
}

export async function createSession(user: typeof hardcodedUser) {
  const token = createToken({
    sub: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE,
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    maxAge: SESSION_MAX_AGE,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
}

export async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getSession() {
  const token = (await cookies()).get(SESSION_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  try {
    return verifyToken(token);
  } catch {
    return null;
  }
}

export const demoCredentials = {
  email: hardcodedUser.email,
  password: hardcodedUser.password,
};
