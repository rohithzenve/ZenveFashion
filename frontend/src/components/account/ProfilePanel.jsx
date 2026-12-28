import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CircleUserRound,
  Mail,
  Pencil,
  Phone,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

import { updateMyProfile } from "../../api/userApi";

function ProfilePanel({ user, onProfileUpdated }) {
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    fullName: user?.fullName ?? "",
    phone: user?.phone ?? "",
  });

  useEffect(() => {
    setForm({
      fullName: user?.fullName ?? "",
      phone: user?.phone ?? "",
    });
  }, [user?.fullName, user?.phone]);

  const initials = (form.fullName || user?.email || "Z")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

  const handleCancel = () => {
    setForm({
      fullName: user?.fullName ?? "",
      phone: user?.phone ?? "",
    });

    setEditing(false);
    setError("");
    setSuccess("");
  };

  const handleSave = async (event) => {
    event.preventDefault();

    if (!form.fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^\d{10}$/.test(form.phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const response = await updateMyProfile({
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
      });

      const responseData = response?.data ?? response ?? {};

      const updatedUser = {
        ...user,
        ...responseData,
        fullName: responseData.fullName ?? form.fullName.trim(),
        phone: responseData.phone ?? form.phone.trim(),
      };

      onProfileUpdated?.(updatedUser);

      setForm({
        fullName: updatedUser.fullName,
        phone: updatedUser.phone,
      });

      setEditing(false);
      setSuccess("Your profile has been updated successfully.");
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.response?.data?.error ||
          err?.message ||
          "Unable to update your profile.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handlePhoneChange = (event) => {
    const phone = event.target.value.replace(/\D/g, "").slice(0, 10);

    setForm((current) => ({
      ...current,
      phone,
    }));

    setError("");
    setSuccess("");
  };

  const inputClass =
    "w-full border-b border-[#ded9ce] bg-transparent py-2.5 text-sm text-[#193d31] outline-none transition placeholder:text-[#aaa397] focus:border-[#a17b42] disabled:opacity-50";

  return (
    <section className="min-w-0 text-[#193d31]">
      {/* Page heading */}
      <header className="mb-6">
        <div className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#a17b42]">
          <Sparkles size={13} />
          The Zenve experience
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">
              A little more
              <br className="hidden sm:block" />
              about you<span className="text-[#b99a68]">.</span>
            </h1>

            <p className="mt-2 max-w-lg text-sm leading-6 text-[#77766d]">
              Your identity, preferences and personal details — all in one
              place.
            </p>
          </div>

          <span className="pb-1 text-[9px] uppercase tracking-[0.18em] text-[#99958b]">
            My account / 01
          </span>
        </div>
      </header>

      {/* Identity card */}
      <section className="relative mb-5 overflow-hidden bg-[#193d31] p-5 text-white sm:p-7">
        <div className="pointer-events-none absolute -right-12 -top-20 h-48 w-48 rounded-full border border-white/10" />

        <div className="relative flex flex-wrap items-center justify-between gap-5">
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#d9c69d]/70 bg-[#d9c69d]/15 font-display text-2xl text-[#e5d2aa]">
              {initials || "Z"}
            </div>

            <div className="min-w-0">
              <p className="mb-1 text-[9px] uppercase tracking-[0.2em] text-[#d9c69d]">
                Welcome back
              </p>

              <h2 className="truncate font-display text-2xl sm:text-3xl">
                {form.fullName || "Your name"}
              </h2>

              <p className="mt-1 break-all text-xs text-white/60">
                {user?.email || "Your Zenve account"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 border border-white/20 px-3 py-2 text-[9px] uppercase tracking-[0.15em] text-[#e5d2aa]">
            <ShieldCheck size={14} />
            Account
          </div>
        </div>

        <div className="relative mt-5 flex items-center justify-between border-t border-white/15 pt-4">
          <span className="text-[9px] uppercase tracking-[0.18em] text-white/50">
            Your details, your control
          </span>

          <span className="font-display text-sm italic text-[#d9c69d]">
            Made personal.
          </span>
        </div>
      </section>

      {/* Personal information */}
      <section className="border border-[#e7e1d5] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eae5dc] px-5 py-4 sm:px-7">
          <div>
            <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#a17b42]">
              Personal information
            </p>

            <h3 className="font-display text-2xl">Your details</h3>
          </div>

          {!editing && (
            <button
              type="button"
              onClick={() => {
                setEditing(true);
                setSuccess("");
              }}
              className="group flex items-center gap-2 border-b border-[#b99a68] pb-1 text-xs transition hover:text-[#a17b42]"
            >
              <Pencil size={13} />
              Edit details
              <ArrowUpRight
                size={13}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
          )}
        </div>

        <form onSubmit={handleSave}>
          <div className="divide-y divide-[#eee9df] px-5 sm:px-7">
            {/* Full name */}
            <div className="grid gap-3 py-5 sm:grid-cols-[170px_minmax(0,1fr)] sm:items-center">
              <label
                htmlFor="profile-full-name"
                className="flex items-center gap-3 text-xs text-[#77766d]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#f4f1e9] text-[#a17b42]">
                  <CircleUserRound size={16} />
                </span>
                Full name
              </label>

              {editing ? (
                <input
                  id="profile-full-name"
                  type="text"
                  value={form.fullName}
                  onChange={(event) => {
                    setForm((current) => ({
                      ...current,
                      fullName: event.target.value,
                    }));
                    setError("");
                  }}
                  disabled={saving}
                  maxLength={100}
                  placeholder="Enter your full name"
                  className={inputClass}
                />
              ) : (
                <p className="break-words text-sm">
                  {form.fullName || "Not added yet"}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="grid gap-3 py-5 sm:grid-cols-[170px_minmax(0,1fr)] sm:items-center">
              <div className="flex items-center gap-3 text-xs text-[#77766d]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#f4f1e9] text-[#a17b42]">
                  <Mail size={16} />
                </span>
                Email address
              </div>

              <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                <p className="break-all text-sm">
                  {user?.email || "Not available"}
                </p>

                <span className="text-[9px] uppercase tracking-[0.14em] text-[#54745d]">
                  Registered
                </span>
              </div>
            </div>

            {/* Phone */}
            <div className="grid gap-3 py-5 sm:grid-cols-[170px_minmax(0,1fr)] sm:items-center">
              <label
                htmlFor="profile-phone"
                className="flex items-center gap-3 text-xs text-[#77766d]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#f4f1e9] text-[#a17b42]">
                  <Phone size={16} />
                </span>
                Phone number
              </label>

              {editing ? (
                <input
                  id="profile-phone"
                  type="tel"
                  inputMode="numeric"
                  value={form.phone}
                  onChange={handlePhoneChange}
                  disabled={saving}
                  maxLength={10}
                  placeholder="10-digit mobile number"
                  className={inputClass}
                />
              ) : (
                <p className="break-all text-sm tabular-nums">
                  {form.phone || "Not added yet"}
                </p>
              )}
            </div>
          </div>

          {/* Feedback and actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#eae5dc] bg-[#faf9f5] px-5 py-4 sm:px-7">
            <div className="min-w-0 flex-1">
              {error ? (
                <p role="alert" className="text-xs text-red-600">
                  {error}
                </p>
              ) : success ? (
                <p role="status" className="text-xs text-green-700">
                  {success}
                </p>
              ) : (
                <p className="text-[10px] text-[#99958b]">
                  Your personal information stays private.
                </p>
              )}
            </div>

            {editing && (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-[#77766d] hover:text-[#193d31] disabled:opacity-50"
                >
                  <X size={14} />
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 bg-[#193d31] px-5 py-3 text-xs font-medium text-white transition hover:bg-[#285541] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Check size={14} />
                  {saving ? "Saving..." : "Save changes"}
                </button>
              </div>
            )}
          </div>
        </form>
      </section>

      <p className="mt-4 text-center font-display text-sm italic text-[#aaa397]">
        A more personal way to experience Zenve.
      </p>
    </section>
  );
}

export default ProfilePanel;
