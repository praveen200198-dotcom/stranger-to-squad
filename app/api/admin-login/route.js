
import { createHmac, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";

// ADMIN LOGIN
export async function POST(request) {
  try {
    const { password } = await request.json();

    const adminPassword = process.env.ADMIN_PASSWORD;
    const secret = process.env.ADMIN_SESSION_SECRET;

    if (!adminPassword || !secret) {
      return NextResponse.json(
        { success: false, message: "Admin configuration missing" },
        { status: 500 }
      );
    }

    if (
      typeof password !== "string" ||
      password.length !== adminPassword.length ||
      !timingSafeEqual(
        Buffer.from(password),
        Buffer.from(adminPassword)
      )
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid password" },
        { status: 401 }
      );
    }

    const expires = Date.now() + 8 * 60 * 60 * 1000;

    const signature = createHmac("sha256", secret)
      .update(String(expires))
      .digest("hex");

    const response = NextResponse.json({
      success: true,
      message: "Login successful",
    });

    response.cookies.set(
      "sts_admin_session",
      `${expires}.${signature}`,
      {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 8 * 60 * 60,
      }
    );

    return response;

  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Login failed" },
      { status: 500 }
    );
  }
}

// ADMIN LOGOUT
export async function DELETE() {
  const response = NextResponse.json({
    success: true,
    message: "Logged out successfully",
  });

  response.cookies.set("sts_admin_session", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
    expires: new Date(0),
  });

  return response;
}
