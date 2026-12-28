import { useEffect, useState, useCallback } from "react";

import useAuth from "../hooks/useAuth";

import {
  getStores,
  getAvailableSlots,
  createStoreBooking,
  getStoreBookings,
  cancelStoreBooking,
} from "../api/storeVisitApi";

import { getApiError } from "../api/httpClient";

import { outlineDarkButton, primaryButton } from "../utils/uiStyles";

// Configuration
const OPEN_TIME = "10:00";
const CLOSE_TIME = "21:00";
const MAX_DAYS_AHEAD = 90;

// ID helpers
const storeIdOf = (o) => o.storeId ?? o.id ?? o.store_id;

const slotIdOf = (o) => o.slotId ?? o.id ?? o.slot_id;

const bookingIdOf = (o) => o.bookingId ?? o.id ?? o.booking_id;

// Response helpers
const list = (data) =>
  Array.isArray(data)
    ? data
    : (data?.items ?? data?.content ?? data?.data ?? []);

const hhmm = (t) => (typeof t === "string" ? t.slice(0, 5) : "");

const formatTime = (t) => {
  const value = hhmm(t);
  if (!value) return "";

  const [hour, minute] = value.split(":").map(Number);

  if (Number.isNaN(hour) || Number.isNaN(minute)) {
    return "";
  }

  return `${hour % 12 || 12}:${String(minute).padStart(
    2,
    "0",
  )} ${hour < 12 ? "AM" : "PM"}`;
};

const slotLabel = (s) => {
  const day = s.visitDate ?? s.slotDate ?? s.date ?? "";
  const start = formatTime(s.startTime ?? s.start_time);
  const end = formatTime(s.endTime ?? s.end_time);

  const time = start && end ? `${start} to ${end}` : "";

  return [day, time].filter(Boolean).join(", ");
};

// Local date formatting
const dateText = (daysFromToday) => {
  const day = new Date();

  day.setDate(day.getDate() + daysFromToday);

  const year = day.getFullYear();
  const month = String(day.getMonth() + 1).padStart(2, "0");
  const date = String(day.getDate()).padStart(2, "0");

  return `${year}-${month}-${date}`;
};

// Normalize date values
const normalizeDate = (value) => {
  if (!value) return "";

  if (Array.isArray(value)) {
    const [year, month, day] = value;
    return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }

  return String(value).slice(0, 10);
};

// Check store opening hours
const isWithinHours = (slot, store) => {
  const start = hhmm(slot.startTime ?? slot.start_time);
  const end = hhmm(slot.endTime ?? slot.end_time);

  if (!start || !end) return true;

  const opening = hhmm(store?.openingTime ?? store?.opening_time) || OPEN_TIME;

  const closing = hhmm(store?.closingTime ?? store?.closing_time) || CLOSE_TIME;

  return start >= opening && end <= closing;
};

const isSlotAvailable = (slot) => {
  const available = slot.isAvailable ?? slot.is_available;

  if (available === false || available === 0) {
    return false;
  }

  const status = String(slot.status ?? "").toUpperCase();

  if (["BOOKED", "UNAVAILABLE", "CANCELLED", "FULL"].includes(status)) {
    return false;
  }

  const current = Number(slot.currentBookings ?? slot.current_bookings ?? 0);

  const maximum = slot.maximumBookings ?? slot.maximum_bookings;

  if (maximum != null && current >= Number(maximum)) {
    return false;
  }

  return true;
};

const field =
  "mt-1.5 w-full rounded-sm border border-[#d6d2c0] px-4 py-3 outline-none focus:border-forest-900 focus:ring-[3px] focus:ring-gold-400/40";

function StorePage() {
  const { user } = useAuth();

  const userId = user?.userId ?? user?.id;

  // Data
  const [stores, setStores] = useState([]);
  const [slots, setSlots] = useState([]);
  const [bookings, setBookings] = useState([]);

  // Selection
  const [storeId, setStoreId] = useState("");
  const [date, setDate] = useState("");
  const [slotId, setSlotId] = useState("");

  // Customer
  const [name, setName] = useState(user?.fullName || "");
  const [phone, setPhone] = useState(user?.phone || "");

  // UI state
  const [loading, setLoading] = useState(true);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [cancellingId, setCancellingId] = useState(null);

  const [msg, setMsg] = useState({
    type: "",
    text: "",
  });

  // Load bookings
  const loadBookings = useCallback(async () => {
    if (!userId) return;

    try {
      const response = await getStoreBookings(userId);
      setBookings(list(response));
    } catch (error) {
      setMsg({
        type: "error",
        text: getApiError(error, "Could not load bookings."),
      });
    }
  }, [userId]);

  // Load stores
  useEffect(() => {
    let cancelled = false;

    const loadStores = async () => {
      setLoading(true);

      try {
        const response = await getStores();
        if (cancelled) return;

        const storeList = list(response);

        setStores(storeList);

        // Do not automatically select a store.
        setStoreId("");
      } catch (error) {
        if (!cancelled) {
          setMsg({
            type: "error",
            text: getApiError(error, "Could not load stores."),
          });
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadStores();

    return () => {
      cancelled = true;
    };
  }, []);

  // Load bookings when user is available
  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  // Selected store
  const store = stores.find((s) => String(storeIdOf(s)) === String(storeId));

  // Load slots ONLY when store and date are selected
  useEffect(() => {
    if (!storeId || !date) {
      setSlots([]);
      setSlotId("");
      setSlotsLoading(false);
      return;
    }

    let cancelled = false;

    const loadSlots = async () => {
      setSlotsLoading(true);
      setSlots([]);
      setSlotId("");

      try {
        // Backend receives both storeId and date.
        const response = await getAvailableSlots(storeId, date);

        if (cancelled) return;

        const responseSlots = list(response);

        const filteredSlots = responseSlots.filter((slot) => {
          const responseStoreId =
            slot.storeId ??
            slot.store_id ??
            slot.store?.storeId ??
            slot.store?.id;

          const responseDate = normalizeDate(
            slot.visitDate ?? slot.visit_date ?? slot.slotDate ?? slot.date,
          );

          // Reject slots belonging to another store.
          if (
            responseStoreId != null &&
            String(responseStoreId) !== String(storeId)
          ) {
            return false;
          }

          // Reject slots belonging to another date.
          if (responseDate && responseDate !== date) {
            return false;
          }

          return isSlotAvailable(slot) && isWithinHours(slot, store);
        });

        setSlots(filteredSlots);
      } catch (error) {
        if (!cancelled) {
          setSlots([]);

          setMsg({
            type: "error",
            text: getApiError(error, "Could not load available slots."),
          });
        }
      } finally {
        if (!cancelled) {
          setSlotsLoading(false);
        }
      }
    };

    loadSlots();

    return () => {
      cancelled = true;
    };
  }, [storeId, date, store]);

  // Selected slot
  const selectedSlot = slots.find(
    (s) => String(slotIdOf(s)) === String(slotId),
  );

  // Available slots
  const visibleSlots = slots;

  // Store selection
  const handleStoreChange = (value) => {
    setStoreId(value);
    setSlotId("");
    setSlots([]);
    setMsg({ type: "", text: "" });
  };

  // Date selection
  const handleDateChange = (value) => {
    setDate(value);
    setSlotId("");
    setSlots([]);
    setMsg({ type: "", text: "" });
  };

  // Appointment booking
  const submit = async (e) => {
    e.preventDefault();

    if (bookingLoading) return;

    if (!userId) {
      return setMsg({
        type: "error",
        text: "Please log in before booking an appointment.",
      });
    }

    if (!storeId) {
      return setMsg({
        type: "error",
        text: "Please select a store.",
      });
    }

    if (!date) {
      return setMsg({
        type: "error",
        text: "Please select an appointment date.",
      });
    }

    if (!slotId || !selectedSlot) {
      return setMsg({
        type: "error",
        text: "Choose an available time slot.",
      });
    }

    if (!name.trim() || !/^\d{10}$/.test(phone)) {
      return setMsg({
        type: "error",
        text: "Enter your name and a valid 10-digit phone number.",
      });
    }

    setBookingLoading(true);
    setMsg({ type: "", text: "" });

    try {
      await createStoreBooking(userId, {
        storeId: Number(storeId),
        slotId: Number(slotId),
        customerName: name.trim(),
        phone,
        remarks: "",
      });

      // Only show success after backend confirms.
      setBookingSuccess(true);

      setSlotId("");

      // Refresh available slots and bookings.
      await Promise.all([
        loadBookings(),
        (async () => {
          const response = await getAvailableSlots(storeId, date);
          setSlots(
            list(response).filter((s) => {
              const sid =
                s.storeId ?? s.store_id ?? s.store?.storeId ?? s.store?.id;

              const sd = normalizeDate(
                s.visitDate ?? s.visit_date ?? s.slotDate ?? s.date,
              );

              return (
                (sid == null || String(sid) === String(storeId)) &&
                (!sd || sd === date) &&
                isSlotAvailable(s) &&
                isWithinHours(s, store)
              );
            }),
          );
        })(),
      ]);
    } catch (error) {
      setMsg({
        type: "error",
        text: getApiError(error, "Could not book this appointment."),
      });
    } finally {
      setBookingLoading(false);
    }
  };

  // Cancel appointment
  const cancel = async (id) => {
    if (!userId || cancellingId !== null) return;

    const confirmed = window.confirm(
      "Are you sure you want to cancel this appointment?",
    );

    if (!confirmed) return;

    setCancellingId(id);

    try {
      await cancelStoreBooking(userId, id);

      setMsg({
        type: "ok",
        text: "Appointment cancelled successfully.",
      });

      await loadBookings();

      // Reload slots if a store and date are selected.
      if (storeId && date) {
        const response = await getAvailableSlots(storeId, date);

        setSlots(
          list(response).filter((s) => {
            const sid =
              s.storeId ?? s.store_id ?? s.store?.storeId ?? s.store?.id;

            const sd = normalizeDate(
              s.visitDate ?? s.visit_date ?? s.slotDate ?? s.date,
            );

            return (
              (sid == null || String(sid) === String(storeId)) &&
              (!sd || sd === date) &&
              isSlotAvailable(s) &&
              isWithinHours(s, store)
            );
          }),
        );
      }
    } catch (error) {
      setMsg({
        type: "error",
        text: getApiError(error, "Could not cancel appointment."),
      });
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <main className="mx-auto max-w-[1280px] px-4 pb-24 pt-12 md:px-14 md:pt-16">
      {/* Heading */}
      <h1 className="font-display text-5xl font-medium text-forest-900 md:text-[64px]">
        Meet us in store
      </h1>

      <span className="my-6 block h-px w-14 bg-gold-400" />

      <p className="max-w-xl text-muted">
        Try your size and your pet’s size together, and pick up online orders.
        Open daily 10:00 AM to 9:00 PM.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1fr]">
        {/* Booking form */}
        <form
          onSubmit={submit}
          noValidate
          className="space-y-5 border border-line bg-ivory p-6 md:p-8"
        >
          <h2 className="font-display text-2xl text-forest-900">
            Book an appointment
          </h2>

          {/* Store selection */}
          <label className="block text-sm text-muted">
            Select Store
            <select
              value={storeId}
              disabled={loading || stores.length === 0}
              onChange={(e) => handleStoreChange(e.target.value)}
              className={field}
            >
              <option value="">
                {loading ? "Loading stores..." : "Choose a store"}
              </option>

              {stores.map((s) => (
                <option key={storeIdOf(s)} value={storeIdOf(s)}>
                  {s.storeName ?? s.store_name ?? s.name}
                  {s.city ? `, ${s.city}` : ""}
                </option>
              ))}
            </select>
          </label>

          {/* Store information */}
          {store && (
            <div className="border border-line bg-white p-4">
              <p className="font-semibold text-forest-900">
                {store.storeName ?? store.store_name ?? store.name}
              </p>

              <p className="mt-1 text-sm text-muted">
                {[
                  store.address ?? store.addressLine1,
                  store.city,
                  store.state,
                  store.pincode,
                ]
                  .filter(Boolean)
                  .join(", ")}
              </p>

              <p className="mt-2 text-xs text-muted">
                Open{" "}
                {formatTime(store.openingTime ?? store.opening_time) ||
                  "10:00 AM"}
                {" – "}
                {formatTime(store.closingTime ?? store.closing_time) ||
                  "9:00 PM"}
              </p>
            </div>
          )}

          {/* Date selection */}
          <label className="block text-sm text-muted">
            Select Date
            <input
              type="date"
              value={date}
              min={dateText(0)}
              max={dateText(MAX_DAYS_AHEAD)}
              disabled={!storeId}
              onChange={(e) => handleDateChange(e.target.value)}
              className={`${field} disabled:cursor-not-allowed disabled:opacity-50`}
            />
          </label>

          {/* Available slots */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium text-forest-900">
                {!storeId
                  ? "Select a store first"
                  : !date
                    ? "Select a date to view available slots"
                    : "Available time slots"}
              </p>

              {date && visibleSlots.length > 0 && (
                <span className="text-xs text-muted">
                  {visibleSlots.length} available
                </span>
              )}
            </div>

            {date && (
              <p className="mt-1 text-xs text-muted">
                Showing slots for {date}
              </p>
            )}

            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {slotsLoading && (
                <p className="col-span-full py-5 text-sm text-muted">
                  Loading available slots...
                </p>
              )}

              {!slotsLoading &&
                storeId &&
                date &&
                visibleSlots.length === 0 && (
                  <p className="col-span-full border border-dashed border-line p-5 text-center text-sm text-muted">
                    No available slots for this date. Please select another
                    date.
                  </p>
                )}

              {!storeId && !loading && (
                <p className="col-span-full text-sm text-muted">
                  Choose a store to continue.
                </p>
              )}

              {visibleSlots.map((s) => {
                const selected = String(slotIdOf(s)) === String(slotId);

                return (
                  <button
                    key={slotIdOf(s)}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setSlotId(String(slotIdOf(s)));
                      setMsg({ type: "", text: "" });
                    }}
                    className={`rounded-md border px-3 py-4 text-center text-sm font-medium transition-all duration-200 ${
                      selected
                        ? "border-forest-900 bg-forest-900 text-white shadow-md"
                        : "border-[#d6d2c0] bg-white text-forest-900 hover:border-forest-900 hover:bg-[#f4f1e7]"
                    }`}
                  >
                    <span className="block">
                      {formatTime(s.startTime ?? s.start_time)}
                    </span>

                    <span
                      className={`my-1 block text-xs ${
                        selected ? "text-white/70" : "text-muted"
                      }`}
                    >
                      to
                    </span>

                    <span className="block">
                      {formatTime(s.endTime ?? s.end_time)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected slot */}
          {selectedSlot && (
            <div className="flex items-center gap-3 border border-forest-900/20 bg-[#f0f1e8] p-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest-900 text-white">
                ✓
              </div>

              <div>
                <p className="text-xs text-muted">Selected appointment</p>

                <p className="font-semibold text-forest-900">
                  {slotLabel(selectedSlot)}
                </p>
              </div>
            </div>
          )}

          {/* Customer name */}
          <label className="block text-sm text-muted">
            Your Name
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className={field}
            />
          </label>

          {/* Phone */}
          <label className="block text-sm text-muted">
            Phone Number
            <input
              type="tel"
              value={phone}
              maxLength={10}
              inputMode="numeric"
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
              placeholder="10-digit mobile number"
              className={field}
            />
          </label>

          {/* Messages */}
          {msg.text && (
            <p
              role="status"
              className={`text-sm ${
                msg.type === "ok" ? "text-forest-800" : "text-red-700"
              }`}
            >
              {msg.text}
            </p>
          )}

          {/* Booking button */}
          <button
            type="submit"
            disabled={
              bookingLoading ||
              loading ||
              slotsLoading ||
              !storeId ||
              !date ||
              !slotId
            }
            className={`${primaryButton} w-full disabled:cursor-not-allowed disabled:opacity-50`}
          >
            {bookingLoading ? "Booking appointment..." : "Book a store visit"}
          </button>
        </form>

        {/* Booking history */}
        <section>
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-3xl text-forest-900">
              Your visits
            </h2>

            <button
              type="button"
              onClick={loadBookings}
              className="text-sm underline"
            >
              Refresh
            </button>
          </div>

          {bookings.length === 0 && (
            <p className="mt-4 text-muted">No bookings yet.</p>
          )}

          <ul className="mt-5 space-y-3">
            {bookings.map((b) => {
              const status = String(
                b.status ?? b.bookingStatus ?? b.booking_status ?? "CONFIRMED",
              ).toUpperCase();

              const id = bookingIdOf(b);

              return (
                <li
                  key={id}
                  className="flex items-center justify-between gap-4 border border-line p-5"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-forest-900">
                      {b.storeName ??
                        b.store_name ??
                        b.store?.storeName ??
                        b.store?.name ??
                        "Zenve store"}
                    </p>

                    <p className="mt-1 text-sm text-muted">
                      {slotLabel(b.slot ?? b)}
                    </p>

                    <p className="mt-2 text-xs font-semibold">
                      Status: {status}
                    </p>
                  </div>

                  {!["CANCELLED", "COMPLETED"].includes(status) && (
                    <button
                      type="button"
                      disabled={cancellingId !== null}
                      onClick={() => cancel(id)}
                      className={`${outlineDarkButton} !px-5 !py-2 disabled:opacity-50`}
                    >
                      {cancellingId === id ? "Cancelling..." : "Cancel"}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      {/* Booking success modal */}
      {bookingSuccess && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setBookingSuccess(false)}
        >
          <div
            className="w-full max-w-md rounded-lg bg-white p-8 text-center shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-success-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <svg
                className="h-9 w-9 text-green-700"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <h2
              id="booking-success-title"
              className="font-display text-3xl text-forest-900"
            >
              Appointment Booked!
            </h2>

            <p className="mt-3 text-muted">
              Your store visit has been successfully booked. We look forward to
              seeing you!
            </p>

            <button
              type="button"
              onClick={() => setBookingSuccess(false)}
              className={`${primaryButton} mt-7 w-full`}
            >
              Done
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default StorePage;
