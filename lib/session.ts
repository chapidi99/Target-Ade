import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const secret = new TextEncoder().encode(process.env.SESSION_SECRET);

export type TargetSession = {
  praxisId: string;
  username: string;
};

export async function createSessionToken(
  session: TargetSession
): Promise<string> {
  return new SignJWT({
    praxisId: session.praxisId,
    username: session.username,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(secret);
}

export async function getSession(): Promise<TargetSession | null> {
  const cookieStore = await cookies();

  const token = cookieStore.get("target_session")?.value;

  if (!token) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, secret);

    return {
      praxisId: String(payload.praxisId),
      username: String(payload.username),
    };
  } catch {
    return null;
  }
}