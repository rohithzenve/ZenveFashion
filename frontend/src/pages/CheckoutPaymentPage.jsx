import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Banknote, MapPin, ShieldCheck } from "lucide-react";
import { placeOrder } from "../api/orderApi";
import { createRazorpayOrder, verifyRazorpayPayment } from "../api/paymentApi";
import useAddresses from "../hooks/useAddresses";
import useAuth from "../hooks/useAuth";
import useCart from "../hooks/useCart";
import { formatPrice } from "../utils/priceUtils";
import { openRazorpayCheckout } from "../utils/razorpayUtils";
import { outlineDarkButton, primaryButton } from "../utils/uiStyles";
import EmptyCart from "../components/cart/EmptyCart";
import OrderSummary from "../components/cart/OrderSummary";
import CheckoutSteps from "../components/checkout/CheckoutSteps";
import RazorpayModal from "../components/checkout/RazorpayModal";

function CheckoutPaymentPage() {
  const navigate = useNavigate();
  const { items, summary, clearCart } = useCart();
  const { selectedAddress } = useAddresses();
  const { user } = useAuth();
  const [paymentMode, setPaymentMode] = useState("razorpay");
  const [isPlacing, setIsPlacing] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [mockRazorpayOrder, setMockRazorpayOrder] = useState(null);

  const completeOrder = async ({
    paymentMethod,
    paymentId = "",
    razorpayOrderId = "",
    razorpaySignature = "",
    paymentStatus = "pending",
  }) => {
    const order = await placeOrder({
      user,
      items,
      address: selectedAddress,
      paymentMethod,
      paymentId,
      razorpayOrderId,
      razorpaySignature,
      paymentStatus,
      promoCode: summary.promoCode,
      summary,
    });

    clearCart();

    navigate("/order-success", {
      replace: true,
      state: {
        order: {
          ...order,
          paymentMethod: paymentMethod,
        },
      },
    });
  };

  const handlePayNow = async () => {
    setIsPlacing(true);
    setSubmitError("");

    try {
      if (paymentMode === "cod") {
        await completeOrder({
          paymentMethod: "cod",
          paymentStatus: "pending",
        });
        return;
      }

      const rzpOrder = await createRazorpayOrder({
        amount: summary.total,
        receipt: `rcpt_${Date.now()}`,
      });

      if (rzpOrder.key) {
        const paymentResult = await openRazorpayCheckout({
          key: rzpOrder.key,
          amount: rzpOrder.amount,
          currency: rzpOrder.currency,
          razorpayOrderId: rzpOrder.razorpayOrderId,
          customer: {
            fullName: selectedAddress.fullName,
            phone: selectedAddress.phone,
            email: user?.email || "",
          },
        });

        const verified = await verifyRazorpayPayment(paymentResult);

        await completeOrder({
          paymentMethod: "razorpay",
          paymentId: verified.paymentId || paymentResult.razorpayPaymentId,
          razorpayOrderId: paymentResult.razorpayOrderId,
          razorpaySignature: paymentResult.razorpaySignature,
          paymentStatus: "paid",
        });
      } else {
        setMockRazorpayOrder(rzpOrder);
        setIsPlacing(false);
      }
    } catch (error) {
      setSubmitError(
        error?.message || "Unable to complete payment. Please try again.",
      );
      setIsPlacing(false);
    }
  };

  const handleMockRazorpaySuccess = async (paymentResult) => {
    setIsPlacing(true);
    setSubmitError("");

    try {
      const verified = await verifyRazorpayPayment(paymentResult);

      setMockRazorpayOrder(null);
      await completeOrder({
        paymentMethod: "razorpay",
        paymentId: verified.paymentId || paymentResult.razorpayPaymentId,
        razorpayOrderId: paymentResult.razorpayOrderId,
        razorpaySignature: paymentResult.razorpaySignature,
        paymentStatus: "paid",
      });
    } catch (error) {
      setMockRazorpayOrder(null);
      setSubmitError(
        error?.message || "Payment verification failed. Please try again.",
      );
      setIsPlacing(false);
    }
  };

  const handleMockRazorpayCancel = () => {
    setMockRazorpayOrder(null);
    setSubmitError("Payment was cancelled. You can try again.");
  };

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-[1280px] px-4 py-10 md:px-14 md:py-14">
        <EmptyCart />
      </main>
    );
  }

  if (!selectedAddress) {
    return <Navigate to="/checkout/address" replace />;
  }

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-10 md:px-14 md:py-14">
      <CheckoutSteps currentStep={2} />

      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <section>
          <h1 className="font-display text-4xl font-medium leading-[1.05] text-forest-900 md:text-[46px]">
            Payment
          </h1>

          <div className="mb-8 mt-6 border border-line bg-ivory p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="mt-0.5 shrink-0 text-gold-400" />
                <div>
                  <p className="text-sm font-semibold text-forest-900">
                    Deliver to {selectedAddress.fullName}
                  </p>
                  <p className="text-sm text-muted">
                    {selectedAddress.addressLine}, {selectedAddress.city},{" "}
                    {selectedAddress.state} - {selectedAddress.pincode}
                  </p>
                  <p className="text-sm text-muted">
                    Phone: {selectedAddress.phone}
                  </p>
                </div>
              </div>
              <Link
                to="/checkout/address"
                className="shrink-0 text-sm font-medium text-forest-900 underline"
              >
                Change
              </Link>
            </div>
          </div>

          <h2 className="mb-4 font-display text-2xl font-semibold text-forest-900">
            Select payment option
          </h2>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => {
                setPaymentMode("razorpay");
                setSubmitError("");
              }}
              className={`flex w-full items-start gap-3.5 border p-4 text-left transition ${
                paymentMode === "razorpay"
                  ? "border-forest-900 bg-ivory"
                  : "border-line bg-white hover:border-forest-900"
              }`}
            >
              <span
                className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                  paymentMode === "razorpay"
                    ? "border-forest-900"
                    : "border-muted"
                }`}
              >
                {paymentMode === "razorpay" && (
                  <span className="h-2 w-2 rounded-full bg-forest-900" />
                )}
              </span>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-sm font-semibold text-forest-900">
                    <ShieldCheck size={17} className="text-emerald-700" />
                    Pay Online via Razorpay
                  </span>
                  <span className="rounded-sm bg-emerald-700 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    Instant
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted">
                  UPI, Google Pay, PhonePe, Credit / Debit Cards, Netbanking
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setPaymentMode("cod");
                setSubmitError("");
              }}
              className={`flex w-full items-start gap-3.5 border p-4 text-left transition ${
                paymentMode === "cod"
                  ? "border-forest-900 bg-ivory"
                  : "border-line bg-white hover:border-forest-900"
              }`}
            >
              <span
                className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                  paymentMode === "cod" ? "border-forest-900" : "border-muted"
                }`}
              >
                {paymentMode === "cod" && (
                  <span className="h-2 w-2 rounded-full bg-forest-900" />
                )}
              </span>
              <div>
                <span className="flex items-center gap-2 text-sm font-semibold text-forest-900">
                  <Banknote size={17} className="text-gold-400" />
                  Cash on Delivery
                </span>
                <p className="mt-1 text-xs text-muted">
                  Pay with cash or UPI when your order arrives
                </p>
              </div>
            </button>
          </div>

          {submitError && (
            <p className="mt-4 text-sm text-red-600">{submitError}</p>
          )}

          <div className="mt-10 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
            <Link to="/checkout/address" className={outlineDarkButton}>
              Back to address
            </Link>
            <button
              type="button"
              disabled={isPlacing}
              onClick={handlePayNow}
              className={`${primaryButton} disabled:cursor-not-allowed disabled:opacity-60`}
            >
              {isPlacing
                ? "Processing..."
                : paymentMode === "razorpay"
                  ? `Pay via Razorpay · ${formatPrice(summary.total)}`
                  : `Place order · ${formatPrice(summary.total)}`}
            </button>
          </div>
        </section>

        <OrderSummary items={items} summary={summary} />
      </div>

      {mockRazorpayOrder && (
        <RazorpayModal
          amount={summary.total}
          orderId={mockRazorpayOrder.razorpayOrderId}
          customer={selectedAddress}
          onSuccess={handleMockRazorpaySuccess}
          onCancel={handleMockRazorpayCancel}
        />
      )}
    </main>
  );
}

export default CheckoutPaymentPage;
