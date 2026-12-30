import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { brandName } from "../data/brandContent";
import { footerContent } from "../data/navigationContent";
import useAuth from "../hooks/useAuth";

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: `By accessing or placing an order on ${brandName}, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our website or services.`,
  },
  {
    title: "2. Account & Registration",
    body: "You must provide accurate name, phone number, and email details during registration. Account sign-in uses one-time passcodes (OTP) sent to your registered email. You are responsible for keeping your account access secure.",
  },
  {
    title: "3. Products, Sizing & Pet Tailoring",
    body: "Our garments for men, women, pets, and twinning sets are crafted in limited runs. Colours may vary slightly depending on screen settings. For pet apparel, please verify chest girth and breed fit guidelines before placing an order.",
  },
  {
    title: "4. Pricing & Payments",
    body: "All listed prices are in Indian Rupees (INR) and inclusive of applicable GST. Online payments are processed securely via Razorpay (UPI, Cards, Netbanking). Cash on Delivery (COD) is available on eligible orders and pincodes.",
  },
  {
    title: "5. Shipping & Delivery",
    body: "Estimated delivery dates depend on your delivery pincode and product availability. Orders above ₹3,000 qualify for complimentary delivery unless stated otherwise at checkout.",
  },
  {
    title: "6. Cancellations, Returns & Refunds",
    body: "Orders can be cancelled or delivery addresses updated before the order is shipped. Eligible items may be returned or exchanged within 7 days of delivery provided tags and original packaging are intact. Refunds for prepaid orders are initiated back to the original payment method within 5–7 business days.",
  },
  {
    title: "7. Contact Us",
    body: `For any questions regarding orders, sizing, or these terms, reach us at ${footerContent.email} or visit our showroom at ${footerContent.address}.`,
  },
];

function TermsPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  return (
    <main className="mx-auto max-w-[960px] px-4 py-12 md:px-14 md:py-16">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-forest-900"
      >
        <ArrowLeft size={15} />
        <span>Back</span>
      </button>

      <header className="border-b border-line pb-6">
        <p className="text-xs uppercase tracking-[0.25em] text-gold-400">
          Legal & policies
        </p>
        <h1 className="mt-2 font-display text-4xl font-medium text-forest-900 md:text-5xl">
          Terms & Conditions
        </h1>
        <p className="mt-2 text-sm text-muted">
          Last updated: December 2026 · {brandName}
        </p>
      </header>

      <div className="mt-8 space-y-7">
        {sections.map((section) => (
          <section key={section.title} className="space-y-2">
            <h2 className="font-display text-2xl font-medium text-forest-900">
              {section.title}
            </h2>
            <p className="text-sm leading-relaxed text-muted">{section.body}</p>
          </section>
        ))}
      </div>

      <div className="mt-10 border-t border-line pt-6">
        <Link
          to={isAuthenticated ? "/shop" : "/register"}
          className="text-sm font-medium text-forest-900 underline"
        >
          {isAuthenticated ? "Continue shopping" : "Back to registration"}
        </Link>
      </div>
    </main>
  );
}

export default TermsPage;
