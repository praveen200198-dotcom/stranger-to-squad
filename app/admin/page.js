
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import * as XLSX from "xlsx";

export default function AdminPage() {
  const router = useRouter();

  const [bookings, setBookings] = useState([]);
  const [trips, setTrips] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [updating, setUpdating] = useState("");

  // LOGOUT
  async function handleLogout() {
    try {
      const response = await fetch("/api/admin-login", {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Logout failed");
      }

      router.replace("/admin-login");
      router.refresh();
    } catch (err) {
      setError(err.message || "Logout failed");
    }
  }

  // NORMALIZE TEXT
  function normalize(value) {
    return String(value || "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  }

  // FORMAT DATE
  function formatTravelDate(date) {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return String(date);
    }

    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Kolkata",
    }).format(parsedDate);
  }

  // FIND MATCHING TRIP
  function findTrip(destination) {
    const searchValue = normalize(destination);

    if (!searchValue) return null;

    return (
      trips.find((item) =>
        normalize(item.slug) === searchValue ||
        normalize(item.destination) === searchValue ||
        normalize(item.tripName) === searchValue
      ) || null
    );
  }

  // GET TRIP NAME
  function getTripName(destination) {
    const trip = findTrip(destination);

    if (trip?.tripName) {
      return trip.tripName;
    }

    return String(destination || "-")
      .replace(/-/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  }

  // LOAD BOOKINGS AND TRIPS
  async function loadData() {
    try {
      setLoading(true);
      setError("");

      const [bookingResponse, tripResponse] = await Promise.all([
        fetch("/api/bookings", { cache: "no-store" }),
        fetch("/api/bookings?type=trips", { cache: "no-store" }),
      ]);

      const bookingResult = await bookingResponse.json();
      const tripResult = await tripResponse.json();

      if (!bookingResponse.ok || !bookingResult.success) {
        throw new Error(
          bookingResult.message || "Unable to load bookings"
        );
      }

      setBookings(bookingResult.bookings || []);

      setTrips(
        tripResult.success ? tripResult.trips || [] : []
      );
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  // STATISTICS
  const totalBookings = bookings.length;

  const pendingBookings = bookings.filter(
    (item) => item.bookingStatus === "Pending"
  ).length;

  const confirmedBookings = bookings.filter(
    (item) => item.bookingStatus === "Confirmed"
  ).length;

  // SEARCH BOOKINGS
  const filteredBookings = useMemo(() => {
    const value = search.toLowerCase();

    return bookings.filter((booking) => {
      const destination = String(booking.destination || "");
      const trip = trips.find((item) => {
        const searchValue = normalize(destination);

        return (
          normalize(item.slug) === searchValue ||
          normalize(item.destination) === searchValue ||
          normalize(item.tripName) === searchValue
        );
      });

      const tripName = trip?.tripName || destination;

      return [
        booking.bookingId,
        booking.name,
        booking.email,
        booking.mobile,
        destination,
        tripName,
        booking.bookingStatus,
        booking.paymentStatus,
      ]
        .join(" ")
        .toLowerCase()
        .includes(value);
    });
  }, [bookings, trips, search]);

  // UPDATE BOOKING
  async function updateBooking(bookingId, field, value) {
    try {
      setUpdating(bookingId + field);
      setError("");

      const booking = bookings.find(
        (item) => item.bookingId === bookingId
      );

      const payload = {
        action: "updateStatus",
        bookingId,
        bookingStatus:
          field === "bookingStatus"
            ? value
            : booking?.bookingStatus,
        paymentStatus:
          field === "paymentStatus"
            ? value
            : booking?.paymentStatus,
      };

      const response = await fetch("/api/bookings", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to update booking"
        );
      }

      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdating("");
    }
  }

  // EXPORT EXCEL
  function exportToExcel() {
    const exportData = filteredBookings.map((booking) => {
      const trip = findTrip(booking.destination);

      return {
        "Booking ID": booking.bookingId,
        "Customer Name": booking.name,
        Email: booking.email,
        Mobile: booking.mobile,
        "Trip Name": getTripName(booking.destination),
        Destination: booking.destination,
        "Trip Price": trip?.price || "",
        "Travel Date": formatTravelDate(booking.travelDate),
        Travellers: booking.travelers,
        "Booking Status": booking.bookingStatus,
        "Payment Status": booking.paymentStatus,
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Bookings"
    );

    XLSX.writeFile(
      workbook,
      "Stranger_To_Squad_Bookings.xlsx"
    );
  }

  return (
    <main className="min-h-screen bg-[#10110f] text-white px-4 md:px-10 py-8">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-10">
          <div>
            <p className="text-orange-500 font-bold tracking-widest text-sm">
              Stranger To Squad
            </p>

            <h1 className="text-3xl md:text-4xl font-black mt-2">
              ADMIN DASHBOARD
            </h1>

            <p className="text-gray-400 mt-2">
              Manage your trip bookings and payments.
            </p>
          </div>

          {/* HEADER BUTTONS */}
          <div className="flex flex-wrap gap-3">
            <a
              href="/admin/trips"
              className="bg-[#252620] border border-white/10 px-5 py-3 rounded-xl font-bold"
            >
              Manage Trips
            </a>

            <a
              href="/admin/payments"
              className="bg-orange-500 hover:bg-orange-400 text-black px-5 py-3 rounded-xl font-bold"
            >
              Payment Management
            </a>

            <button
              onClick={loadData}
              className="bg-[#252620] border border-white/10 px-5 py-3 rounded-xl font-bold"
            >
              Refresh
            </button>

            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-500 text-white px-5 py-3 rounded-xl font-bold"
            >
              Logout
            </button>
          </div>
        </div>

        {/* ERROR */}
        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-400 p-4 rounded-xl mb-6">
            {error}
          </div>
        )}

        {/* STATISTICS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          <div className="bg-[#1b1c19] border border-white/10 rounded-2xl p-6">
            <p className="text-gray-400">Total Bookings</p>
            <h2 className="text-4xl font-black mt-3">
              {totalBookings}
            </h2>
          </div>

          <div className="bg-[#1b1c19] border border-white/10 rounded-2xl p-6">
            <p className="text-yellow-400">Pending Bookings</p>
            <h2 className="text-4xl font-black mt-3">
              {pendingBookings}
            </h2>
          </div>

          <div className="bg-[#1b1c19] border border-white/10 rounded-2xl p-6">
            <p className="text-green-400">Confirmed Bookings</p>
            <h2 className="text-4xl font-black mt-3">
              {confirmedBookings}
            </h2>
          </div>
        </div>

        {/* BOOKING MANAGEMENT */}
        <section className="bg-[#1b1c19] border border-white/10 rounded-2xl p-5 md:p-7">

          <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-black">
                Booking Management
              </h2>

              <p className="text-gray-400 text-sm mt-1">
                {filteredBookings.length} bookings found
              </p>
            </div>

            <button
              onClick={exportToExcel}
              disabled={filteredBookings.length === 0}
              className="bg-green-600 hover:bg-green-500 disabled:opacity-40 text-white px-5 py-3 rounded-xl font-bold"
            >
              Export Excel
            </button>
          </div>

          {/* SEARCH */}
          <input
            type="text"
            placeholder="Search name, booking ID, mobile, trip..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#10110f] border border-white/20 rounded-xl p-4 mb-6 outline-none focus:border-orange-500"
          />

          {/* BOOKINGS TABLE */}
          {loading ? (
            <p className="text-gray-400 py-10 text-center">
              Loading bookings...
            </p>
          ) : filteredBookings.length === 0 ? (
            <p className="text-gray-400 py-10 text-center">
              No bookings found.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left min-w-[1050px]">
                <thead className="text-gray-400 border-b border-white/10">
                  <tr>
                    <th className="p-4">Booking ID</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Mobile</th>
                    <th className="p-4">Trip Name</th>
                    <th className="p-4">Travel Date</th>
                    <th className="p-4">Travellers</th>
                    <th className="p-4">Booking Status</th>
                    <th className="p-4">Payment</th>
                    <th className="p-4">Details</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredBookings.map((booking) => (
                    <tr
                      key={booking.bookingId}
                      className="border-b border-white/5 hover:bg-white/5"
                    >
                      <td className="p-4 text-orange-400 font-bold">
                        {booking.bookingId}
                      </td>

                      <td className="p-4">
                        {booking.name}
                      </td>

                      <td className="p-4">
                        {booking.mobile}
                      </td>

                      <td className="p-4 font-bold">
                        {getTripName(booking.destination)}
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        {formatTravelDate(booking.travelDate)}
                      </td>

                      <td className="p-4">
                        {booking.travelers}
                      </td>

                      <td className="p-4">
                        <select
                          value={booking.bookingStatus || "Pending"}
                          disabled={
                            updating === booking.bookingId + "bookingStatus"
                          }
                          onChange={(e) =>
                            updateBooking(
                              booking.bookingId,
                              "bookingStatus",
                              e.target.value
                            )
                          }
                          className="bg-[#10110f] border border-white/20 rounded-lg p-2"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Rejected">Rejected</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>

                      <td className="p-4">
                        <select
                          value={booking.paymentStatus || "Unpaid"}
                          disabled={
                            updating === booking.bookingId + "paymentStatus"
                          }
                          onChange={(e) =>
                            updateBooking(
                              booking.bookingId,
                              "paymentStatus",
                              e.target.value
                            )
                          }
                          className="bg-[#10110f] border border-white/20 rounded-lg p-2"
                        >
                          <option value="Unpaid">Unpaid</option>
                          <option value="Paid">Paid</option>
                          <option value="Refunded">Refunded</option>
                        </select>
                      </td>

                      <td className="p-4">
                        <button
                          onClick={() => setSelectedBooking(booking)}
                          className="bg-orange-500 hover:bg-orange-400 text-black px-4 py-2 rounded-lg font-bold"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* BOOKING DETAILS POPUP */}
        {selectedBooking && (
          <div
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            onClick={() => setSelectedBooking(null)}
          >
            <div
              className="bg-[#1b1c19] border border-white/10 rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const trip = findTrip(selectedBooking.destination);

                return (
                  <>
                    <div className="flex justify-between items-center mb-7">
                      <div>
                        <p className="text-orange-500 text-sm font-bold tracking-widest">
                          Stranger To Squad
                        </p>

                        <h2 className="text-2xl font-black mt-1">
                          Booking Details
                        </h2>
                      </div>

                      <button
                        onClick={() => setSelectedBooking(null)}
                        className="text-gray-400 text-3xl"
                      >
                        ×
                      </button>
                    </div>

                    {/* CUSTOMER INFORMATION */}
                    <div className="mb-7">
                      <h3 className="text-lg font-bold text-orange-400 mb-4">
                        Customer Information
                      </h3>

                      <div className="grid sm:grid-cols-2 gap-4">
                        {[
                          ["Booking ID", selectedBooking.bookingId],
                          ["Customer Name", selectedBooking.name],
                          ["Email Address", selectedBooking.email],
                          ["Mobile Number", selectedBooking.mobile],
                        ].map(([label, value]) => (
                          <div
                            key={label}
                            className="bg-[#10110f] border border-white/10 rounded-xl p-4"
                          >
                            <p className="text-gray-400 text-xs mb-2">
                              {label}
                            </p>

                            <p className="font-semibold break-all">
                              {value || "-"}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* TRIP INFORMATION */}
                    <div className="mb-7">
                      <h3 className="text-lg font-bold text-orange-400 mb-4">
                        Trip Information
                      </h3>

                      {trip?.image && (
                        <img
                          src={trip.image}
                          alt={trip.tripName || "Trip"}
                          className="w-full h-48 object-cover rounded-xl mb-4"
                        />
                      )}

                      <div className="grid sm:grid-cols-2 gap-4">
                        {[
                          [
                            "Trip Name",
                            trip?.tripName || getTripName(selectedBooking.destination),
                          ],
                          [
                            "Destination",
                            trip?.destination || selectedBooking.destination,
                          ],
                          [
                            "Trip Price",
                            trip?.price !== undefined && trip?.price !== ""
                              ? `₹${trip.price}`
                              : "Not available",
                          ],
                          [
                            "Travel Date",
                            formatTravelDate(selectedBooking.travelDate),
                          ],
                          [
                            "Number of Travellers",
                            selectedBooking.travelers,
                          ],
                          [
                            "Available Seats",
                            trip?.availableSeats !== undefined &&
                            trip?.availableSeats !== ""
                              ? trip.availableSeats
                              : "Not available",
                          ],
                        ].map(([label, value]) => (
                          <div
                            key={label}
                            className="bg-[#10110f] border border-white/10 rounded-xl p-4"
                          >
                            <p className="text-gray-400 text-xs mb-2">
                              {label}
                            </p>

                            <p className="font-semibold">
                              {value || "-"}
                            </p>
                          </div>
                        ))}
                      </div>

                      {trip?.description && (
                        <div className="bg-[#10110f] border border-white/10 rounded-xl p-4 mt-4">
                          <p className="text-gray-400 text-xs mb-2">
                            Trip Description
                          </p>

                          <p className="text-gray-200 leading-7">
                            {trip.description}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* BOOKING AND PAYMENT STATUS */}
                    <div className="mb-6">
                      <h3 className="text-lg font-bold text-orange-400 mb-4">
                        Booking & Payment Status
                      </h3>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="bg-[#10110f] border border-white/10 rounded-xl p-4">
                          <p className="text-gray-400 text-xs mb-2">
                            Booking Status
                          </p>

                          <p className="font-bold">
                            {selectedBooking.bookingStatus || "Pending"}
                          </p>
                        </div>

                        <div className="bg-[#10110f] border border-white/10 rounded-xl p-4">
                          <p className="text-gray-400 text-xs mb-2">
                            Payment Status
                          </p>

                          <p className="font-bold">
                            {selectedBooking.paymentStatus || "Unpaid"}
                          </p>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedBooking(null)}
                      className="w-full bg-orange-500 hover:bg-orange-400 text-black py-3 rounded-xl font-black"
                    >
                      CLOSE
                    </button>
                  </>
                );
              })()}
            </div>
          </div>
        )}

      </div>
    </main>
  );
}
