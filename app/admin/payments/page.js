
"use client";

import { useEffect, useState } from "react";
import * as XLSX from "xlsx";

export default function PaymentManagement() {
  const [bookings, setBookings] = useState([]);
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState("");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [paymentForms, setPaymentForms] = useState({});

  async function loadData() {
    try {
      setLoading(true);
      setError("");

      const [bookingResponse, tripResponse] = await Promise.all([
        fetch("/api/bookings", { cache: "no-store" }),
        fetch("/api/bookings?type=trips", { cache: "no-store" }),
      ]);

      const bookingData = await bookingResponse.json();
      const tripData = await tripResponse.json();

      if (!bookingResponse.ok || !bookingData.success) {
        throw new Error(bookingData.message || "Unable to load bookings");
      }

      const bookingList = bookingData.bookings || [];

      setBookings(bookingList);
      setTrips(tripData.success ? tripData.trips || [] : []);

      const forms = {};

      bookingList.forEach((booking) => {
        forms[booking.bookingId] = {
          transactionId: booking.transactionId || "",
          paymentDate: booking.paymentDate
            ? String(booking.paymentDate).slice(0, 10)
            : "",
          upiReference: booking.upiReference || "",
          paymentStatus: booking.paymentStatus || "Unpaid",
        };
      });

      setPaymentForms(forms);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function normalize(value) {
    return String(value || "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  }

  function findTrip(destination) {
    const value = normalize(destination);

    return trips.find((trip) =>
      [trip.slug, trip.destination, trip.tripName].some(
        (field) => normalize(field) === value
      )
    );
  }

  function getAmount(booking) {
    const trip = findTrip(booking.destination);
    return Number(trip?.price || 0) * Number(booking.travelers || 0);
  }

  function money(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
  }

  function changeField(bookingId, field, value) {
    setPaymentForms((previous) => ({
      ...previous,
      [bookingId]: {
        ...previous[bookingId],
        [field]: value,
      },
    }));
  }

  async function savePayment(bookingId) {
    try {
      setSaving(bookingId);
      setError("");
      setMessage("");

      const form = paymentForms[bookingId];

      if (form.paymentStatus === "Paid") {
        if (!form.transactionId.trim()) {
          throw new Error("Enter Transaction ID before marking Paid");
        }

        if (!form.paymentDate) {
          throw new Error("Select Payment Date before marking Paid");
        }

        if (!form.upiReference.trim()) {
          throw new Error("Enter UPI Reference before marking Paid");
        }
      }

      const response = await fetch("/api/bookings", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "updatePaymentDetails",
          bookingId,
          paymentStatus: form.paymentStatus,
          transactionId: form.transactionId,
          paymentDate: form.paymentDate,
          upiReference: form.upiReference,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to save payment");
      }

      setMessage("Payment details saved successfully!");
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving("");
    }
  }

  const paidBookings = bookings.filter(
    (booking) => booking.paymentStatus === "Paid"
  );

  const unpaidBookings = bookings.filter(
    (booking) => booking.paymentStatus !== "Paid"
  );

  const totalAmount = bookings.reduce(
    (sum, booking) => sum + getAmount(booking), 0
  );

  const paidAmount = paidBookings.reduce(
    (sum, booking) => sum + getAmount(booking), 0
  );

  const unpaidAmount = unpaidBookings.reduce(
    (sum, booking) => sum + getAmount(booking), 0
  );

  const filteredBookings = bookings.filter((booking) => {
    const trip = findTrip(booking.destination);

    return [
      booking.bookingId,
      booking.name,
      booking.mobile,
      booking.email,
      trip?.tripName,
      booking.destination,
      booking.paymentStatus,
      booking.transactionId,
      booking.upiReference,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());
  });

  function exportExcel() {
    const data = filteredBookings.map((booking) => ({
      "Booking ID": booking.bookingId,
      Customer: booking.name,
      Mobile: booking.mobile,
      Trip: findTrip(booking.destination)?.tripName || booking.destination,
      Travellers: booking.travelers,
      "Total Amount": getAmount(booking) || "Not available",
      "Payment Status": booking.paymentStatus,
      "Transaction ID": booking.transactionId || "",
      "Payment Date": booking.paymentDate || "",
      "UPI Reference": booking.upiReference || "",
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Payments");

    XLSX.writeFile(workbook, "Stranger_To_Squad_Payments.xlsx");
  }

  return (
    <main className="min-h-screen bg-[#10110f] text-white px-4 md:px-10 py-8">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-wrap justify-between items-center gap-4 mb-10">
          <div>
            <p className="text-orange-500 font-bold tracking-widest text-sm">
              Stranger To Squad
            </p>
            <h1 className="text-3xl md:text-4xl font-black mt-2">
              PAYMENT MANAGEMENT
            </h1>
            <p className="text-gray-400 mt-2">
              Manage customer payments and payment verification.
            </p>
          </div>

          <div className="flex gap-3">
            <a
              href="/admin"
              className="bg-[#252620] border border-white/10 px-5 py-3 rounded-xl font-bold"
            >
              Admin Dashboard
            </a>
            <button
              onClick={loadData}
              className="bg-[#252620] border border-white/10 px-5 py-3 rounded-xl font-bold"
            >
              Refresh
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-400 p-4 rounded-xl mb-5">
            {error}
          </div>
        )}

        {message && (
          <div className="bg-green-500/10 border border-green-500 text-green-400 p-4 rounded-xl mb-5">
            {message}
          </div>
        )}

        {/* SUMMARY */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
          <div className="bg-[#1b1c19] border border-white/10 rounded-2xl p-6">
            <p className="text-gray-400">Total Expected</p>
            <h2 className="text-3xl font-black mt-3">
              {money(totalAmount)}
            </h2>
          </div>

          <div className="bg-[#1b1c19] border border-white/10 rounded-2xl p-6">
            <p className="text-green-400">Paid Amount</p>
            <h2 className="text-3xl font-black mt-3">
              {money(paidAmount)}
            </h2>
            <p className="text-gray-400 text-sm mt-2">
              {paidBookings.length} paid bookings
            </p>
          </div>

          <div className="bg-[#1b1c19] border border-white/10 rounded-2xl p-6">
            <p className="text-yellow-400">Unpaid Amount</p>
            <h2 className="text-3xl font-black mt-3">
              {money(unpaidAmount)}
            </h2>
            <p className="text-gray-400 text-sm mt-2">
              {unpaidBookings.length} unpaid bookings
            </p>
          </div>

          <div className="bg-[#1b1c19] border border-white/10 rounded-2xl p-6">
            <p className="text-gray-400">Total Transactions</p>
            <h2 className="text-3xl font-black mt-3">
              {bookings.length}
            </h2>
          </div>
        </div>

        {/* PAYMENT RECORDS */}
        <section className="bg-[#1b1c19] border border-white/10 rounded-2xl p-5 md:p-7">

          <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-black">
                Customer Payments
              </h2>
              <p className="text-gray-400 text-sm mt-1">
                {filteredBookings.length} records found
              </p>
            </div>

            <button
              onClick={exportExcel}
              disabled={!filteredBookings.length}
              className="bg-green-600 hover:bg-green-500 disabled:opacity-40 px-5 py-3 rounded-xl font-bold"
            >
              Export Excel
            </button>
          </div>

          <input
            type="text"
            placeholder="Search booking ID, customer, mobile..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#10110f] border border-white/20 rounded-xl p-4 mb-6 outline-none focus:border-orange-500"
          />

          {loading ? (
            <p className="text-gray-400 text-center py-10">
              Loading payments...
            </p>
          ) : filteredBookings.length === 0 ? (
            <p className="text-gray-400 text-center py-10">
              No payment records found.
            </p>
          ) : (
            <div className="space-y-6">
              {filteredBookings.map((booking) => {
                const trip = findTrip(booking.destination);
                const form = paymentForms[booking.bookingId] || {};
                const amount = getAmount(booking);

                return (
                  <article
                    key={booking.bookingId}
                    className="bg-[#10110f] border border-white/10 rounded-2xl p-5"
                  >
                    <div className="flex flex-wrap justify-between gap-4 mb-5">
                      <div>
                        <p className="text-orange-400 font-bold">
                          {booking.bookingId}
                        </p>
                        <h3 className="text-xl font-bold mt-2">
                          {booking.name}
                        </h3>
                        <p className="text-gray-400 text-sm">
                          {trip?.tripName || booking.destination} · {booking.travelers} travellers
                        </p>
                        <p className="text-gray-400 text-sm mt-1">
                          {booking.mobile}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-gray-400 text-sm">Total Amount</p>
                        <p className="text-orange-400 text-2xl font-black mt-1">
                          {amount ? money(amount) : "Not available"}
                        </p>
                        <p className="text-gray-400 text-xs mt-1">
                          {trip?.price ? `${money(trip.price)} per person` : "Trip price unavailable"}
                        </p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-400 text-sm mb-2">
                          Transaction ID
                        </label>
                        <input
                          value={form.transactionId || ""}
                          onChange={(e) =>
                            changeField(
                              booking.bookingId,
                              "transactionId",
                              e.target.value
                            )
                          }
                          placeholder="Enter transaction ID"
                          className="w-full bg-[#1b1c19] border border-white/20 rounded-lg p-3"
                        />
                      </div>

                      <div>
                        <label className="block text-gray-400 text-sm mb-2">
                          Payment Date
                        </label>
                        <input
                          type="date"
                          value={form.paymentDate || ""}
                          onChange={(e) =>
                            changeField(
                              booking.bookingId,
                              "paymentDate",
                              e.target.value
                            )
                          }
                          className="w-full bg-[#1b1c19] border border-white/20 rounded-lg p-3"
                        />
                      </div>

                      <div>
                        <label className="block text-gray-400 text-sm mb-2">
                          UPI Reference Number
                        </label>
                        <input
                          value={form.upiReference || ""}
                          onChange={(e) =>
                            changeField(
                              booking.bookingId,
                              "upiReference",
                              e.target.value
                            )
                          }
                          placeholder="Enter UPI reference number"
                          className="w-full bg-[#1b1c19] border border-white/20 rounded-lg p-3"
                        />
                      </div>

                      <div>
                        <label className="block text-gray-400 text-sm mb-2">
                          Payment Status
                        </label>
                        <select
                          value={form.paymentStatus || "Unpaid"}
                          onChange={(e) =>
                            changeField(
                              booking.bookingId,
                              "paymentStatus",
                              e.target.value
                            )
                          }
                          className="w-full bg-[#1b1c19] border border-white/20 rounded-lg p-3"
                        >
                          <option value="Unpaid">Unpaid</option>
                          <option value="Paid">Paid</option>
                          <option value="Refunded">Refunded</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex justify-end mt-5">
                      <button
                        onClick={() => savePayment(booking.bookingId)}
                        disabled={saving === booking.bookingId}
                        className="bg-orange-500 hover:bg-orange-400 disabled:opacity-50 text-black px-7 py-3 rounded-xl font-black"
                      >
                        {saving === booking.bookingId
                          ? "SAVING..."
                          : "SAVE PAYMENT DETAILS"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
