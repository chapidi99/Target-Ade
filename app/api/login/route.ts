import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import { practices } from "@/lib/practices";
import { createSessionToken } from "@/lib/session";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const username = String(body.username ?? "").trim();
    const password = String(body.password ?? "");

    // Find the Praxis by username
    const practice = practices.find(
      (item) =>
        item.username.toLowerCase() === username.toLowerCase()
    );

    // Username not found
    if (!practice) {
      return NextResponse.json(
        {
          error: "Benutzername oder Passwort ist nicht korrekt.",
        },
        {
          status: 401,
        }
      );
    }

    // Check entered password against stored password hash
    const passwordCorrect = await bcrypt.compare(
      password,
      practice.passwordHash
    );

    if (!passwordCorrect) {
      return NextResponse.json(
        {
          error: "Benutzername oder Passwort ist nicht korrekt.",
        },
        {
          status: 401,
        }
      );
    }

    // Create secure session token
    const sessionToken = await createSessionToken({
      praxisId: practice.praxisId,
      username: practice.username,
    });

    const response = NextResponse.json({
      success: true,
      praxisId: practice.praxisId,
    });

    // Save login session in secure cookie
    response.cookies.set("target_session", sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 8,
    });

    return response;
  } catch (error) {
    console.error("Login error:", error);

    return NextResponse.json(
      {
        error: "Bei der Anmeldung ist ein Fehler aufgetreten.",
      },
      {
        status: 500,
      }
    );
  }
}