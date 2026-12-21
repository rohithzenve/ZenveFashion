// import { useState } from 'react'
// import { CreditCard, Lock, ShieldCheck, Smartphone, X } from 'lucide-react'
// import { formatPrice } from '../../utils/priceUtils'
// import { outlineDarkButton, primaryButton } from '../../utils/uiStyles'

// const razorpayTabs = [
//   { id: 'upi', label: 'UPI / QR', icon: Smartphone },
//   { id: 'card', label: 'Card', icon: CreditCard },
// ]

// function RazorpayModal({ amount, orderId, customer, onSuccess, onCancel }) {
//   const [selectedTab, setSelectedTab] = useState('upi')
//   const [upiId, setUpiId] = useState('customer@okaxis')
//   const [isProcessing, setIsProcessing] = useState(false)

//   const handleConfirmPayment = () => {
//     setIsProcessing(true)
//     setTimeout(() => {
//       onSuccess({
//         razorpayPaymentId: `pay_${Date.now()}`,
//         razorpayOrderId: orderId,
//         razorpaySignature: `sig_mock_${Date.now()}`,
//         selectedChannel: selectedTab,
//       })
//     }, 600)
//   }

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/60 p-4">
//       <div className="w-full max-w-md overflow-hidden rounded-sm bg-white shadow-2xl">
//         <div className="flex items-center justify-between bg-forest-900 px-5 py-4 text-white">
//           <div>
//             <p className="text-[11px] uppercase tracking-widest text-gold-400">
//               Razorpay Trusted Business
//             </p>
//             <h3 className="font-display text-2xl font-medium">Zenve Fashion</h3>
//           </div>
//           <div className="flex items-center gap-4">
//             <span className="text-lg font-semibold text-gold-300">
//               {formatPrice(amount)}
//             </span>
//             <button
//               type="button"
//               aria-label="Close payment"
//               onClick={onCancel}
//               className="text-white/80 hover:text-white"
//             >
//               <X size={20} />
//             </button>
//           </div>
//         </div>

//         <div className="space-y-4 p-5">
//           <div className="rounded-sm bg-ivory px-3.5 py-2.5 text-xs text-forest-900">
//             <p className="font-medium">
//               {customer?.fullName} · +91 {customer?.phone}
//             </p>
//             <p className="text-muted">Test Razorpay Checkout · Order {orderId}</p>
//           </div>

//           <div className="grid grid-cols-2 gap-2">
//             {razorpayTabs.map((tab) => {
//               const Icon = tab.icon
//               return (
//                 <button
//                   key={tab.id}
//                   type="button"
//                   onClick={() => setSelectedTab(tab.id)}
//                   className={`flex items-center justify-center gap-2 rounded-sm border py-2.5 text-sm font-medium transition ${
//                     selectedTab === tab.id
//                       ? 'border-forest-900 bg-forest-900 text-white'
//                       : 'border-line bg-white text-forest-900'
//                   }`}
//                 >
//                   <Icon size={16} />
//                   {tab.label}
//                 </button>
//               )
//             })}
//           </div>

//           {selectedTab === 'upi' ? (
//             <div>
//               <label
//                 htmlFor="rzp-upi"
//                 className="mb-1 block text-xs font-medium text-forest-900"
//               >
//                 UPI ID / VPA
//               </label>
//               <input
//                 id="rzp-upi"
//                 type="text"
//                 value={upiId}
//                 onChange={(event) => setUpiId(event.target.value)}
//                 className="w-full rounded-sm border border-line px-3 py-2 text-sm outline-none focus:border-forest-900"
//               />
//             </div>
//           ) : (
//             <div className="rounded-sm border border-line bg-ivory/50 p-3 text-xs text-muted">
//               Paying via Razorpay Test Card ending in{' '}
//               <span className="font-semibold text-forest-900">1111</span>
//             </div>
//           )}

//           <div className="flex items-center gap-2 text-xs text-emerald-700">
//             <ShieldCheck size={16} />
//             <span>256-bit SSL secured payment via Razorpay</span>
//           </div>

//           <div className="grid grid-cols-2 gap-3 pt-2">
//             <button
//               type="button"
//               onClick={onCancel}
//               disabled={isProcessing}
//               className={`${outlineDarkButton} w-full`}
//             >
//               Cancel
//             </button>
//             <button
//               type="button"
//               onClick={handleConfirmPayment}
//               disabled={isProcessing}
//               className={`${primaryButton} w-full`}
//             >
//               <span className="flex items-center justify-center gap-1.5">
//                 <Lock size={14} />
//                 <span>{isProcessing ? 'Paying...' : `Pay ${formatPrice(amount)}`}</span>
//               </span>
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default RazorpayModal

import { useState } from "react";
import {
  CreditCard,
  Landmark,
  Lock,
  ShieldCheck,
  Smartphone,
  X,
} from "lucide-react";
import { formatPrice } from "../../utils/priceUtils";
import { outlineDarkButton, primaryButton } from "../../utils/uiStyles";

const razorpayTabs = [
  { id: "upi", label: "UPI", icon: Smartphone },
  { id: "card", label: "Card", icon: CreditCard },
  { id: "netbanking", label: "Netbanking", icon: Landmark },
];

const upiApps = ["Google Pay", "PhonePe", "Paytm"];
const banks = ["SBI", "HDFC Bank", "ICICI Bank", "Axis Bank"];

function RazorpayModal({ amount, orderId, customer, onSuccess, onCancel }) {
  const [selectedTab, setSelectedTab] = useState("upi");
  const [upiApp, setUpiApp] = useState("Google Pay");
  const [upiId, setUpiId] = useState("customer@okaxis");
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [selectedBank, setSelectedBank] = useState("SBI");
  const [errorMessage, setErrorMessage] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCardNumberChange = (event) => {
    const digits = event.target.value.replace(/\D/g, "").slice(0, 16);
    const formatted = digits.replace(/(.{4})/g, "$1 ").trim();
    setCardNumber(formatted);
    setErrorMessage("");
  };

  const handleExpiryChange = (event) => {
    const digits = event.target.value.replace(/\D/g, "").slice(0, 4);
    const formatted =
      digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    setCardExpiry(formatted);
    setErrorMessage("");
  };

  const validateAndPay = () => {
    if (selectedTab === "upi") {
      if (!upiId.includes("@")) {
        setErrorMessage("Enter a valid UPI ID (e.g. name@okaxis).");
        return;
      }
    }

    if (selectedTab === "card") {
      const digits = cardNumber.replace(/\s/g, "");
      if (digits.length !== 16) {
        setErrorMessage("Enter a valid 16 digit card number.");
        return;
      }
      if (!cardName.trim()) {
        setErrorMessage("Enter the cardholder name.");
        return;
      }
      if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
        setErrorMessage("Enter expiry in MM/YY format.");
        return;
      }
      if (!/^\d{3}$/.test(cardCvv)) {
        setErrorMessage("Enter a valid 3 digit CVV.");
        return;
      }
    }

    setErrorMessage("");
    setIsProcessing(true);
    setTimeout(() => {
      onSuccess({
        razorpayPaymentId: `pay_${Date.now()}`,
        razorpayOrderId: orderId,
        razorpaySignature: `sig_mock_${Date.now()}`,
        selectedChannel: selectedTab,
      });
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/60 p-4">
      <div className="w-full max-w-md overflow-hidden rounded-sm bg-white shadow-2xl">
        <div className="flex items-center justify-between bg-forest-900 px-5 py-4 text-white">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-gold-400">
              Razorpay Trusted Business
            </p>
            <h3 className="font-display text-2xl font-medium">Zenve Fashion</h3>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-lg font-semibold text-gold-300">
              {formatPrice(amount)}
            </span>
            <button
              type="button"
              aria-label="Close payment"
              onClick={onCancel}
              className="text-white/80 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="space-y-4 p-5">
          <div className="rounded-sm bg-ivory px-3.5 py-2.5 text-xs text-forest-900">
            <p className="font-medium">
              {customer?.fullName} · +91 {customer?.phone}
            </p>
            <p className="text-muted">Razorpay Checkout · Order {orderId}</p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {razorpayTabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setSelectedTab(tab.id);
                    setErrorMessage("");
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-sm border py-2.5 text-xs font-medium transition ${
                    selectedTab === tab.id
                      ? "border-forest-900 bg-forest-900 text-white"
                      : "border-line bg-white text-forest-900"
                  }`}
                >
                  <Icon size={15} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {selectedTab === "upi" && (
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {upiApps.map((app) => (
                  <button
                    key={app}
                    type="button"
                    onClick={() => setUpiApp(app)}
                    className={`rounded-sm border py-2 text-xs font-medium transition ${
                      upiApp === app
                        ? "border-forest-900 bg-ivory text-forest-900"
                        : "border-line bg-white text-muted"
                    }`}
                  >
                    {app}
                  </button>
                ))}
              </div>
              <div>
                <label
                  htmlFor="rzp-upi"
                  className="mb-1 block text-xs font-medium text-forest-900"
                >
                  {upiApp} UPI ID
                </label>
                <input
                  id="rzp-upi"
                  type="text"
                  value={upiId}
                  onChange={(event) => {
                    setUpiId(event.target.value);
                    setErrorMessage("");
                  }}
                  placeholder="name@okaxis"
                  className="w-full rounded-sm border border-line px-3 py-2 text-sm outline-none focus:border-forest-900"
                />
              </div>
            </div>
          )}

          {selectedTab === "card" && (
            <div className="space-y-3">
              <div>
                <label
                  htmlFor="rzp-card-num"
                  className="mb-1 block text-xs font-medium text-forest-900"
                >
                  Card number
                </label>
                <input
                  id="rzp-card-num"
                  type="text"
                  inputMode="numeric"
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={handleCardNumberChange}
                  className="w-full rounded-sm border border-line px-3 py-2 text-sm outline-none focus:border-forest-900"
                />
              </div>
              <div>
                <label
                  htmlFor="rzp-card-name"
                  className="mb-1 block text-xs font-medium text-forest-900"
                >
                  Cardholder name
                </label>
                <input
                  id="rzp-card-name"
                  type="text"
                  placeholder="Ram Kumar"
                  value={cardName}
                  onChange={(event) => {
                    setCardName(event.target.value);
                    setErrorMessage("");
                  }}
                  className="w-full rounded-sm border border-line px-3 py-2 text-sm outline-none focus:border-forest-900"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="rzp-expiry"
                    className="mb-1 block text-xs font-medium text-forest-900"
                  >
                    Expiry (MM/YY)
                  </label>
                  <input
                    id="rzp-expiry"
                    type="text"
                    inputMode="numeric"
                    placeholder="08/28"
                    value={cardExpiry}
                    onChange={handleExpiryChange}
                    className="w-full rounded-sm border border-line px-3 py-2 text-sm outline-none focus:border-forest-900"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rzp-cvv"
                    className="mb-1 block text-xs font-medium text-forest-900"
                  >
                    CVV
                  </label>
                  <input
                    id="rzp-cvv"
                    type="password"
                    inputMode="numeric"
                    maxLength={3}
                    placeholder="123"
                    value={cardCvv}
                    onChange={(event) => {
                      setCardCvv(event.target.value.replace(/\D/g, ""));
                      setErrorMessage("");
                    }}
                    className="w-full rounded-sm border border-line px-3 py-2 text-sm outline-none focus:border-forest-900"
                  />
                </div>
              </div>
            </div>
          )}

          {selectedTab === "netbanking" && (
            <div>
              <p className="mb-2 text-xs font-medium text-forest-900">
                Select your bank
              </p>
              <div className="grid grid-cols-2 gap-2">
                {banks.map((bank) => (
                  <button
                    key={bank}
                    type="button"
                    onClick={() => setSelectedBank(bank)}
                    className={`rounded-sm border py-2 text-xs font-medium transition ${
                      selectedBank === bank
                        ? "border-forest-900 bg-ivory text-forest-900"
                        : "border-line bg-white text-muted"
                    }`}
                  >
                    {bank}
                  </button>
                ))}
              </div>
            </div>
          )}

          {errorMessage && (
            <p className="text-xs text-red-600">{errorMessage}</p>
          )}

          <div className="flex items-center gap-2 text-xs text-emerald-700">
            <ShieldCheck size={16} />
            <span>256-bit SSL secured payment via Razorpay</span>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={onCancel}
              disabled={isProcessing}
              className={`${outlineDarkButton} w-full`}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={validateAndPay}
              disabled={isProcessing}
              className={`${primaryButton} w-full`}
            >
              <span className="flex items-center justify-center gap-1.5">
                <Lock size={14} />
                <span>
                  {isProcessing ? "Paying..." : `Pay ${formatPrice(amount)}`}
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RazorpayModal;
