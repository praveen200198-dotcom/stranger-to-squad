
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "crypto";

// ================================================
// ADMIN AUTHENTICATION
// ================================================

async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  const session = cookieStore.get("sts_admin_session")?.value;
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!session || !secret) return false;

  const parts = session.split(".");
  if (parts.length !== 2) return false;

  const [expires, signature] = parts;

  if (!/^\d+$/.test(expires)) return false;
  if (Number(expires) <= Date.now()) return false;

  const expectedSignature = createHmac("sha256", secret)
    .update(String(expires))
    .digest("hex");

  if (signature.length !== expectedSignature.length) return false;

  return timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  );
}

async function requireAdmin() {
  return await isAdminAuthenticated();
}

// ================================================
// GOOGLE APPS SCRIPT
// ================================================

const getScriptUrl = () => {
  const url = process.env.GOOGLE_APPS_SCRIPT_URL;

  if (!url) {
    throw new Error("Google Apps Script URL is missing");
  }

  return url;
};

async function callAppsScript(payload = null, type = "") {
  const url = new URL(getScriptUrl());

  if (type) {
    url.searchParams.set("type", type);
  }

  const response = await fetch(url.toString(), {
    method: payload ? "POST" : "GET",
    headers: payload
      ? { "Content-Type": "text/plain;charset=utf-8" }
      : undefined,
    body: payload ? JSON.stringify(payload) : undefined,
    redirect: "follow",
    cache: "no-store",
  });

  const text = await response.text();

  let result;

  try {
    result = JSON.parse(text);
  } catch {
    throw new Error("Invalid response from Google Apps Script");
  }

  if (!response.ok || result.success !== true) {
    throw new Error(
      result.message || result.error || "Request failed"
    );
  }

  return result;
}

// ================================================
// RESPONSE HELPER
// ================================================

function errorResponse(message, status = 400) {
  return NextResponse.json(
    { success: false, message },
    { status }
  );
}

// ================================================
// GET BOOKINGS OR TRIPS
// Public: Active trips
// Admin: Bookings and all trips
// ================================================

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");

    if (type === "trips") {
      return NextResponse.json(
        await callAppsScript(null, "trips")
      );
    }

    if (!(await requireAdmin())) {
      return errorResponse("Unauthorized. Please login.", 401);
    }

    return NextResponse.json(await callAppsScript());
  } catch (error) {
    return errorResponse(error.message, 500);
  }
}

// ================================================
// POST - NEWSLETTER / BOOKING / TRIP
// ================================================

export async function POST(request) {
  try {
    const data = await request.json();

    // NEWSLETTER SUBSCRIPTION - PUBLIC
    // Must run before booking validation.

    if (data.action === "subscribeNewsletter") {
      const email = String(data.email || "").trim().toLowerCase();

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return errorResponse("Please enter a valid email address");
      }

      return NextResponse.json(
        await callAppsScript({
          action: "subscribeNewsletter",
          email,
        })
      );
    }

    // ADMIN CREATE TRIP
    if (data.action === "createTrip") {
      if (!(await requireAdmin())) {
        return errorResponse("Unauthorized. Please login.", 401);
      }

      return NextResponse.json(await callAppsScript(data));
    }

    // PUBLIC BOOKING VALIDATION
    const requiredFields = [
      "name",
      "email",
      "mobile",
      "destination",
      "travelDate",
      "travelers",
      "emergencyContact",
      "age",
      "gender",
      "pickupLocation",
    ];

    for (const field of requiredFields) {
      if (
        data[field] === undefined ||
        data[field] === null ||
        String(data[field]).trim() === ""
      ) {
        return errorResponse(`Missing ${field}`);
      }
    }

    // Validate email
    const email = String(data.email).trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return errorResponse("Please enter a valid email address");
    }

    // Validate mobile numbers
    const mobile = String(data.mobile).trim();
    const emergencyContact = String(data.emergencyContact).trim();

    if (!/^[0-9]{10}$/.test(mobile)) {
      return errorResponse("Mobile number must contain 10 digits");
    }

    if (!/^[0-9]{10}$/.test(emergencyContact)) {
      return errorResponse("Emergency contact must contain 10 digits");
    }

    // Validate age
    const age = Number(data.age);

    if (!Number.isInteger(age) || age < 18 || age > 100) {
      return errorResponse("Traveller must be at least 18 years old");
    }

    // Validate travellers
    const travelers = Number(data.travelers);

    if (
      !Number.isInteger(travelers) ||
      travelers < 1 ||
      travelers > 6
    ) {
      return errorResponse("Invalid number of travellers");
    }

    // Validate gender
    const allowedGenders = [
      "Male",
      "Female",
      "Other",
      "Prefer not to say",
    ];

    if (!allowedGenders.includes(data.gender)) {
      return errorResponse("Invalid gender selection");
    }

    // Validate travel date
    const travelDate = String(data.travelDate).trim();

    if (Number.isNaN(Date.parse(travelDate))) {
      return errorResponse("Invalid travel date");
    }

    // Send booking details to Apps Script
    const bookingData = {
      name: String(data.name).trim(),
      email,
      mobile,
      destination: String(data.destination).trim(),
      travelDate,
      travelers,
      emergencyContact,
      age,
      gender: data.gender,
      pickupLocation: String(data.pickupLocation).trim(),
      specialRequests: String(data.specialRequests || "").trim(),
      paymentStatus: "Unpaid",
      bookingStatus: "Pending",
    };

    return NextResponse.json(
      await callAppsScript(bookingData)
    );
  } catch (error) {
    return errorResponse(error.message, 500);
  }
}

// ================================================
// PATCH - UPDATE TRIP / BOOKING / PAYMENT
// ADMIN ONLY
// ================================================

export async function PATCH(request) {
  try {
    if (!(await requireAdmin())) {
      return errorResponse("Unauthorized. Please login.", 401);
    }

    const data = await request.json();

    // UPDATE TRIP
    if (data.action === "updateTrip") {
      if (!data.tripId) {
        return errorResponse("Trip ID is required");
      }

      return NextResponse.json(await callAppsScript(data));
    }

    if (!data.bookingId) {
      return errorResponse("Booking ID is required");
    }

    // UPDATE PAYMENT DETAILS
    if (data.action === "updatePaymentDetails") {
      if (
        data.paymentStatus !== undefined &&
        !["Unpaid", "Paid", "Refunded"].includes(data.paymentStatus)
      ) {
        return errorResponse("Invalid payment status");
      }

      return NextResponse.json(
        await callAppsScript({
          ...data,
          action: "updatePaymentDetails",
        })
      );
    }

    // UPDATE BOOKING / PAYMENT STATUS
    if (
      data.bookingStatus === undefined &&
      data.paymentStatus === undefined
    ) {
      return errorResponse("No status provided");
    }

    if (
      data.bookingStatus !== undefined &&
      !["Pending", "Confirmed", "Rejected", "Cancelled"].includes(
        data.bookingStatus
      )
    ) {
      return errorResponse("Invalid booking status");
    }

    if (
      data.paymentStatus !== undefined &&
      !["Unpaid", "Paid", "Refunded"].includes(data.paymentStatus)
    ) {
      return errorResponse("Invalid payment status");
    }

    return NextResponse.json(
      await callAppsScript({
        ...data,
        action: "updateStatus",
      })
    );
  } catch (error) {
    return errorResponse(error.message, 500);
  }
}

// ================================================
// DELETE - DELETE TRIP OR BOOKING
// ADMIN ONLY
// ================================================

export async function DELETE(request) {
  try {
    if (!(await requireAdmin())) {
      return errorResponse("Unauthorized. Please login.", 401);
    }

    const data = await request.json();

    if (data.tripId) {
      return NextResponse.json(
        await callAppsScript({
          action: "deleteTrip",
          tripId: data.tripId,
        })
      );
    }

    if (data.bookingId) {
      return NextResponse.json(
        await callAppsScript({
          action: "deleteBooking",
          bookingId: data.bookingId,
        })
      );
    }

    return errorResponse("Trip ID or Booking ID is required");
  } catch (error) {
    return errorResponse(error.message, 500);
  }
}
