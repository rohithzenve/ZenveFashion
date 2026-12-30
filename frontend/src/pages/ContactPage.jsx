import { useState } from "react";
import { footerContent } from "../data/navigationContent";
import { primaryButton } from "../utils/uiStyles";

const field =
  "mt-1.5 w-full rounded-sm border border-[#d6d2c0] px-4 py-3 outline-none focus:border-forest-900 focus:ring-[3px] focus:ring-gold-400/40";

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (
      !form.name.trim() ||
      !/^\S+@\S+\.\S+$/.test(form.email) ||
      !form.message.trim()
    ) {
      setError("Enter your name, a valid email and a message.");
      return;
    }
    setError("");
    const body = `${form.message}\n\nFrom: ${form.name} (${form.email})`;
    window.location.href = `mailto:${footerContent.email}?subject=${encodeURIComponent("Message from " + form.name)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main className="mx-auto grid max-w-[1280px] gap-14 px-4 pb-24 pt-12 md:px-14 md:pt-16 lg:grid-cols-2">
      <section>
        <h1 className="font-display text-5xl font-medium text-forest-900 md:text-[64px]">
          Contact
        </h1>
        <span className="my-6 block h-px w-14 bg-gold-400" />
        <p className="text-muted">
          Questions about an order, sizing or a store visit? We reply within one
          working day.
        </p>
        <dl className="mt-8 space-y-5">
          <div>
            <dt className="text-xs uppercase tracking-[0.2em] text-muted">
              Email
            </dt>
            <dd className="text-lg">{footerContent.email}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.2em] text-muted">
              Store
            </dt>
            <dd className="text-lg">{footerContent.address}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.2em] text-muted">
              Hours
            </dt>
            <dd className="text-lg">Daily, 10 am to 9 pm</dd>
          </div>
        </dl>
      </section>

      <form
        onSubmit={submit}
        noValidate
        className="space-y-4 border border-line bg-ivory p-8"
      >
        <label className="block text-sm text-muted">
          Name
          <input value={form.name} onChange={set("name")} className={field} />
        </label>
        <label className="block text-sm text-muted">
          Email
          <input
            type="email"
            value={form.email}
            onChange={set("email")}
            className={field}
          />
        </label>
        <label className="block text-sm text-muted">
          Message
          <textarea
            rows={5}
            value={form.message}
            onChange={set("message")}
            className={field}
          />
        </label>
        {error && <p className="text-sm text-red-700">{error}</p>}
        <button
          type="submit"
          className={`${primaryButton} w-full cursor-pointer`}
        >
          Send message
        </button>
      </form>
    </main>
  );
}

export default ContactPage;
