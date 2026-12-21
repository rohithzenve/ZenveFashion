// const razorpayScriptUrl = 'https://checkout.razorpay.com/v1/checkout.js'

// export const loadRazorpayScript = () =>
//   new Promise((resolve) => {
//     if (window.Razorpay) {
//       resolve(true)
//       return
//     }

//     const script = document.createElement('script')
//     script.src = razorpayScriptUrl
//     script.onload = () => resolve(true)
//     script.onerror = () => resolve(false)
//     document.body.appendChild(script)
//   })

// export const openRazorpayCheckout = async ({
//   key,
//   amount,
//   currency = 'INR',
//   razorpayOrderId,
//   customer,
// }) => {
//   const isLoaded = await loadRazorpayScript()
//   if (!isLoaded || !window.Razorpay) {
//     throw new Error('Unable to load Razorpay checkout. Please try again.')
//   }

//   return new Promise((resolve, reject) => {
//     const options = {
//       key,
//       amount,
//       currency,
//       name: 'Zenve Fashion',
//       description: 'Order payment',
//       prefill: {
//         name: customer?.fullName || '',
//         email: customer?.email || '',
//         contact: customer?.phone || '',
//       },
//       theme: {
//         color: '#072616',
//       },
//       handler: (response) => {
//         resolve({
//           razorpayPaymentId: response.razorpay_payment_id,
//           razorpayOrderId: response.razorpay_order_id || razorpayOrderId,
//           razorpaySignature: response.razorpay_signature || '',
//         })
//       },
//       modal: {
//         ondismiss: () => {
//           reject(new Error('Payment was cancelled.'))
//         },
//       },
//     }

//     if (razorpayOrderId && !razorpayOrderId.startsWith('order_mock_')) {
//       options.order_id = razorpayOrderId
//     }

//     const instance = new window.Razorpay(options)
//     instance.on('payment.failed', (response) => {
//       reject(
//         new Error(
//           response?.error?.description || 'Payment failed. Please try again.',
//         ),
//       )
//     })
//     instance.open()
//   })
// }

import { brandName } from "../data/brandContent";

const razorpayScriptUrl = "https://checkout.razorpay.com/v1/checkout.js";
let scriptPromise = null;

export const loadRazorpayScript = () => {
  if (window.Razorpay) {
    return Promise.resolve(true);
  }

  if (scriptPromise) {
    return scriptPromise;
  }

  scriptPromise = new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = razorpayScriptUrl;
    script.onload = () => resolve(true);
    script.onerror = () => {
      scriptPromise = null;
      resolve(false);
    };
    document.body.appendChild(script);
  });

  return scriptPromise;
};

export const openRazorpayCheckout = async ({
  key,
  amount,
  currency = "INR",
  razorpayOrderId,
  customer,
  description = "Order payment",
}) => {
  const isLoaded = await loadRazorpayScript();

  if (!isLoaded || !window.Razorpay) {
    throw new Error(
      "Unable to load Razorpay checkout. Please check your connection and try again.",
    );
  }

  return new Promise((resolve, reject) => {
    let lastFailureMessage = "";

    const options = {
      key,
      amount,
      currency,
      name: brandName,
      description,
      prefill: {
        name: customer?.fullName || "",
        email: customer?.email || "",
        contact: customer?.phone || "",
      },
      theme: {
        color: "#072616",
      },
      handler: (response) => {
        resolve({
          razorpayPaymentId: response.razorpay_payment_id,
          razorpayOrderId: response.razorpay_order_id || razorpayOrderId,
          razorpaySignature: response.razorpay_signature || "",
        });
      },
      modal: {
        confirm_close: true,
        ondismiss: () => {
          reject(new Error(lastFailureMessage || "Payment was cancelled."));
        },
      },
    };

    if (razorpayOrderId && !razorpayOrderId.startsWith("order_mock_")) {
      options.order_id = razorpayOrderId;
    }

    const instance = new window.Razorpay(options);

    instance.on("payment.failed", (response) => {
      lastFailureMessage =
        response?.error?.description || "Payment failed. Please try again.";
    });

    instance.open();
  });
};
